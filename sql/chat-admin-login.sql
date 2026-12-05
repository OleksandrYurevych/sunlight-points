BEGIN;
CREATE TABLE IF NOT EXISTS public.lp_chat_login_history(
 id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
 user_id uuid NOT NULL REFERENCES auth.users ON DELETE CASCADE,
 old_login text NOT NULL, new_login text NOT NULL,
 admin_id uuid REFERENCES auth.users ON DELETE SET NULL,
 changed_at timestamptz NOT NULL DEFAULT now()
);
ALTER TABLE public.lp_chat_login_history ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON public.lp_chat_login_history FROM PUBLIC,anon,authenticated;

-- Keep the original nickname audit and permit a login change only through
-- the administrator RPC, with an exact transaction-local authorization.
CREATE OR REPLACE FUNCTION public.lp_chat_track_profile()
RETURNS trigger LANGUAGE plpgsql SECURITY DEFINER SET search_path='' AS $$
BEGIN
 IF TG_OP='INSERT' THEN
   INSERT INTO public.lp_chat_nickname_history(user_id,nickname) VALUES(NEW.user_id,NEW.nickname);
 ELSE
   IF NEW.login IS DISTINCT FROM OLD.login THEN
     IF auth.uid() IS NULL OR NOT EXISTS(SELECT 1 FROM public.sunpoints_admins WHERE user_id=auth.uid())
        OR current_setting('lp.chat_login_change',true) IS DISTINCT FROM NEW.user_id::text||':'||NEW.login THEN
       RAISE EXCEPTION 'Public login is permanent';
     END IF;
     INSERT INTO public.lp_chat_login_history(user_id,old_login,new_login,admin_id)
     VALUES(NEW.user_id,OLD.login,NEW.login,auth.uid());
   END IF;
   IF NEW.nickname IS DISTINCT FROM OLD.nickname THEN
     INSERT INTO public.lp_chat_nickname_history(user_id,nickname) VALUES(NEW.user_id,NEW.nickname);
   END IF;
 END IF;
 RETURN NEW;
END;$$;
REVOKE ALL ON FUNCTION public.lp_chat_track_profile() FROM PUBLIC,anon,authenticated;

CREATE OR REPLACE FUNCTION public.lp_chat_admin_change_login(p_email text,p_new_login text)
RETURNS jsonb LANGUAGE plpgsql SECURITY DEFINER SET search_path='' AS $$
DECLARE me uuid:=auth.uid(); target uuid; previous text; next_login text:=lower(btrim(p_new_login));
BEGIN
 IF me IS NULL OR NOT EXISTS(SELECT 1 FROM public.sunpoints_admins WHERE user_id=me) THEN
   RAISE EXCEPTION 'Administrator only' USING ERRCODE='42501';
 END IF;
 IF next_login IS NULL OR next_login !~ '^[a-z0-9_]{3,24}$' THEN
   RAISE EXCEPTION 'Use 3–24 letters, digits or underscores';
 END IF;
 PERFORM pg_advisory_xact_lock(81439511);
 SELECT p.user_id,p.login INTO target,previous
 FROM public.lp_chat_profiles p JOIN auth.users u ON u.id=p.user_id
 WHERE lower(u.email)=lower(btrim(p_email)) FOR UPDATE OF p;
 IF target IS NULL THEN RAISE EXCEPTION 'Chat profile not found'; END IF;
 IF previous=next_login THEN RETURN jsonb_build_object('old_login',previous,'login',next_login,'changed',false); END IF;
 IF EXISTS(SELECT 1 FROM public.lp_chat_profiles WHERE lower(login)=next_login AND user_id<>target)
 OR EXISTS(SELECT 1 FROM public.lp_chat_login_history WHERE user_id<>target AND (lower(old_login)=next_login OR lower(new_login)=next_login)) THEN
   RAISE EXCEPTION 'Login already used or reserved';
 END IF;
 PERFORM set_config('lp.chat_login_change',target::text||':'||next_login,true);
 UPDATE public.lp_chat_profiles SET login=next_login WHERE user_id=target;
 PERFORM set_config('lp.chat_login_change','',true);
 RETURN jsonb_build_object('old_login',previous,'login',next_login,'changed',true);
END;$$;

-- Prevent other accounts from registering a previously retired login.
CREATE OR REPLACE FUNCTION public.lp_chat_reserve_login()
RETURNS trigger LANGUAGE plpgsql SECURITY DEFINER SET search_path='' AS $$
BEGIN
 IF TG_OP='UPDATE' AND NEW.login IS NOT DISTINCT FROM OLD.login THEN RETURN NEW; END IF;
 PERFORM pg_advisory_xact_lock(81439511);
 IF EXISTS(SELECT 1 FROM public.lp_chat_login_history WHERE user_id<>NEW.user_id AND (lower(old_login)=lower(NEW.login) OR lower(new_login)=lower(NEW.login))) THEN
   RAISE EXCEPTION 'Login already used or reserved';
 END IF;
 RETURN NEW;
END;$$;
REVOKE ALL ON FUNCTION public.lp_chat_reserve_login() FROM PUBLIC,anon,authenticated;
DROP TRIGGER IF EXISTS lp_chat_reserve_login_trigger ON public.lp_chat_profiles;
CREATE TRIGGER lp_chat_reserve_login_trigger BEFORE INSERT OR UPDATE OF login ON public.lp_chat_profiles FOR EACH ROW EXECUTE FUNCTION public.lp_chat_reserve_login();
CREATE OR REPLACE FUNCTION public.lp_chat_admin_login_history(p_email text)
RETURNS jsonb LANGUAGE plpgsql SECURITY DEFINER SET search_path='' AS $$
DECLARE target uuid; result jsonb;
BEGIN
 IF auth.uid() IS NULL OR NOT EXISTS(SELECT 1 FROM public.sunpoints_admins WHERE user_id=auth.uid()) THEN RAISE EXCEPTION 'Administrator only' USING ERRCODE='42501'; END IF;
 SELECT p.user_id INTO target FROM public.lp_chat_profiles p JOIN auth.users u ON u.id=p.user_id WHERE lower(u.email)=lower(btrim(p_email));
 IF target IS NULL THEN RAISE EXCEPTION 'Chat profile not found'; END IF;
 SELECT jsonb_build_object('login',p.login,'history',coalesce((SELECT jsonb_agg(jsonb_build_object('old_login',h.old_login,'new_login',h.new_login,'changed_at',h.changed_at) ORDER BY h.changed_at DESC) FROM public.lp_chat_login_history h WHERE h.user_id=target),'[]'::jsonb)) INTO result FROM public.lp_chat_profiles p WHERE p.user_id=target;
 RETURN result;
END;$$;
REVOKE ALL ON FUNCTION public.lp_chat_admin_change_login(text,text),public.lp_chat_admin_login_history(text) FROM PUBLIC,anon,authenticated;
GRANT EXECUTE ON FUNCTION public.lp_chat_admin_change_login(text,text),public.lp_chat_admin_login_history(text) TO authenticated;
NOTIFY pgrst,'reload schema';
COMMIT;