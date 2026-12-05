BEGIN;
CREATE OR REPLACE FUNCTION public.lp_chat_transfer(p_message_id uuid,p_project_id text,p_amount bigint,p_request_id uuid)
RETURNS bigint LANGUAGE plpgsql SECURITY DEFINER SET search_path='' AS $$
DECLARE me uuid:=auth.uid(); recipient uuid; recipient_email text;
BEGIN
 IF me IS NULL THEN RAISE EXCEPTION 'Authentication required'; END IF;
 SELECT m.user_id INTO recipient FROM public.lp_chat_messages m WHERE m.id=p_message_id AND public.lp_chat_can_access(me,m.channel);
 IF recipient IS NULL OR recipient=me THEN RAISE EXCEPTION 'Invalid recipient'; END IF;
 SELECT email INTO recipient_email FROM auth.users WHERE id=recipient;
 IF recipient_email IS NULL THEN RAISE EXCEPTION 'Recipient unavailable'; END IF;
 RETURN public.transfer_sunpoints(recipient_email,p_project_id,p_amount,p_request_id);
END;$$;
REVOKE ALL ON FUNCTION public.lp_chat_transfer(uuid,text,bigint,uuid) FROM PUBLIC,anon,authenticated;
GRANT EXECUTE ON FUNCTION public.lp_chat_transfer(uuid,text,bigint,uuid) TO authenticated;
NOTIFY pgrst,'reload schema';
COMMIT;