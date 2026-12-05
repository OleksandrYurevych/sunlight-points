BEGIN;
CREATE OR REPLACE FUNCTION public.lp_admin_commission_totals()
RETURNS jsonb LANGUAGE plpgsql SECURITY DEFINER SET search_path='' AS $$
DECLARE me uuid:=auth.uid(); result jsonb;
BEGIN
 IF me IS NULL OR NOT EXISTS(SELECT 1 FROM public.sunpoints_admins WHERE user_id=me) THEN RAISE EXCEPTION 'Administrator only' USING ERRCODE='42501'; END IF;
 SELECT jsonb_build_object('total',coalesce(sum(s.amount),0)::text,'projects',coalesce(jsonb_agg(jsonb_build_object('project_id',s.project_id,'balance',s.amount::text)),'[]'::jsonb)) INTO result FROM (SELECT project_id,sum(amount) AS amount FROM public.sunpoints_transactions WHERE user_id=me AND amount>0 AND reason='Transfer commission' AND admin_id IS NULL AND counterparty_login IS NULL GROUP BY project_id) s;
 RETURN result;
END;$$;
REVOKE ALL ON FUNCTION public.lp_admin_commission_totals() FROM PUBLIC,anon,authenticated;
GRANT EXECUTE ON FUNCTION public.lp_admin_commission_totals() TO authenticated;
NOTIFY pgrst,'reload schema';
COMMIT;