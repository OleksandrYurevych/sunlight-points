BEGIN;
INSERT INTO storage.buckets(id,name,public,file_size_limit,allowed_mime_types)
VALUES('sun-chat-media','sun-chat-media',false,5242880,ARRAY['image/jpeg','audio/wav'])
ON CONFLICT(id) DO UPDATE SET public=false,file_size_limit=5242880,allowed_mime_types=EXCLUDED.allowed_mime_types;
CREATE TABLE IF NOT EXISTS public.lp_chat_media_usage (
 user_id uuid NOT NULL REFERENCES auth.users ON DELETE CASCADE,
 day date NOT NULL, kind text NOT NULL CHECK(kind IN ('photo','voice')),
 used integer NOT NULL DEFAULT 0 CHECK(used>=0), PRIMARY KEY(user_id,day,kind)
);
ALTER TABLE public.lp_chat_media_usage ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON public.lp_chat_media_usage FROM PUBLIC,anon,authenticated;
CREATE OR REPLACE FUNCTION public.lp_chat_media_read(p_path text) RETURNS boolean
LANGUAGE sql STABLE SECURITY DEFINER SET search_path='' AS $$
 SELECT EXISTS(SELECT 1 FROM public.lp_chat_messages m WHERE m.body=p_path AND m.kind IN ('photo','voice') AND public.lp_chat_can_access(auth.uid(),m.channel));
$$;
REVOKE ALL ON FUNCTION public.lp_chat_media_read(text) FROM PUBLIC,anon,authenticated;
GRANT EXECUTE ON FUNCTION public.lp_chat_media_read(text) TO authenticated;
DROP POLICY IF EXISTS lp_chat_media_read ON storage.objects;
CREATE POLICY lp_chat_media_read ON storage.objects FOR SELECT TO authenticated
USING(bucket_id='sun-chat-media' AND public.lp_chat_media_read(name));
CREATE OR REPLACE FUNCTION public.lp_chat_media_publish(p_uid uuid,p_kind text,p_path text,p_duration_ms integer)
RETURNS uuid LANGUAGE plpgsql SECURITY DEFINER SET search_path='' AS $$
DECLARE r text; lim integer; secs integer; d date; n integer; mid uuid; mute timestamptz;
BEGIN
 IF p_kind NOT IN ('photo','voice') OR p_path IS NULL OR split_part(p_path,'/',1)<>p_uid::text THEN RAISE EXCEPTION 'Invalid media'; END IF;
 SELECT muted_until INTO mute FROM public.lp_chat_profiles WHERE user_id=p_uid FOR UPDATE;
 IF NOT FOUND THEN RAISE EXCEPTION 'Chat profile required'; END IF;
 IF p_kind='photo' AND mute>now() THEN RAISE EXCEPTION 'Photos temporarily blocked'; END IF;
 r:=public.lp_chat_role(p_uid);
 lim:=CASE r WHEN 'admin' THEN NULL WHEN 'moderator' THEN 50 WHEN 'vip' THEN 20 ELSE 10 END;
 secs:=CASE r WHEN 'admin' THEN 60 WHEN 'moderator' THEN 45 WHEN 'vip' THEN 30 ELSE 15 END;
 IF p_kind='voice' AND (p_duration_ms IS NULL OR p_duration_ms<=0 OR p_duration_ms>secs*1000) THEN RAISE EXCEPTION 'Voice duration exceeds role limit'; END IF;
 IF NOT EXISTS(SELECT 1 FROM storage.objects WHERE bucket_id='sun-chat-media' AND name=p_path) THEN RAISE EXCEPTION 'Media missing'; END IF;
 d:=(clock_timestamp() AT TIME ZONE 'Europe/Kyiv')::date;
 INSERT INTO public.lp_chat_media_usage(user_id,day,kind) VALUES(p_uid,d,p_kind) ON CONFLICT DO NOTHING;
 SELECT used INTO n FROM public.lp_chat_media_usage WHERE user_id=p_uid AND day=d AND kind=p_kind FOR UPDATE;
 IF lim IS NOT NULL AND n>=lim THEN RAISE EXCEPTION 'Daily media limit reached'; END IF;
 UPDATE public.lp_chat_media_usage SET used=used+1 WHERE user_id=p_uid AND day=d AND kind=p_kind;
 INSERT INTO public.lp_chat_messages(user_id,channel,kind,body) VALUES(p_uid,'general',p_kind,p_path) RETURNING id INTO mid;
 RETURN mid;
END;$$;
REVOKE ALL ON FUNCTION public.lp_chat_media_publish(uuid,text,text,integer) FROM PUBLIC,anon,authenticated;
GRANT EXECUTE ON FUNCTION public.lp_chat_media_publish(uuid,text,text,integer) TO service_role;
NOTIFY pgrst,'reload schema';
COMMIT;