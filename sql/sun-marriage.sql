BEGIN;
ALTER TABLE public.lp_chat_profiles ADD COLUMN IF NOT EXISTS marriage_gender text CHECK(marriage_gender IN ('male','female')), ADD COLUMN IF NOT EXISTS marriage_enabled boolean NOT NULL DEFAULT false, ADD COLUMN IF NOT EXISTS last_proposal_at timestamptz;
CREATE TABLE IF NOT EXISTS public.lp_marriages(id uuid PRIMARY KEY DEFAULT gen_random_uuid(), created_at timestamptz NOT NULL DEFAULT now());
CREATE TABLE IF NOT EXISTS public.lp_marriage_members(user_id uuid PRIMARY KEY REFERENCES auth.users ON DELETE CASCADE, marriage_id uuid NOT NULL REFERENCES public.lp_marriages ON DELETE CASCADE);
CREATE TABLE IF NOT EXISTS public.lp_marriage_proposals(id uuid PRIMARY KEY DEFAULT gen_random_uuid(), sender uuid NOT NULL REFERENCES auth.users ON DELETE CASCADE, recipient uuid NOT NULL REFERENCES auth.users ON DELETE CASCADE, state text NOT NULL DEFAULT 'pending' CHECK(state IN ('pending','accepted','declined','cancelled')), created_at timestamptz NOT NULL DEFAULT now(), CHECK(sender<>recipient));
ALTER TABLE public.lp_marriages ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.lp_marriage_members ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.lp_marriage_proposals ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON public.lp_marriages,public.lp_marriage_members,public.lp_marriage_proposals FROM PUBLIC,anon,authenticated;
ALTER TABLE public.lp_chat_messages DROP CONSTRAINT IF EXISTS lp_chat_messages_kind_check;
ALTER TABLE public.lp_chat_messages ADD CONSTRAINT lp_chat_messages_kind_check CHECK(kind IN ('text','sticker','photo','voice','join','leave','marriage'));
CREATE OR REPLACE FUNCTION public.lp_marriage_settings(p_gender text,p_enabled boolean) RETURNS void LANGUAGE plpgsql SECURITY DEFINER SET search_path='' AS $$
BEGIN
 IF auth.uid() IS NULL OR (p_gender IS NOT NULL AND p_gender NOT IN ('male','female')) OR (coalesce(p_enabled,false) AND p_gender IS NULL) THEN RAISE EXCEPTION 'Invalid settings'; END IF;
 UPDATE public.lp_chat_profiles SET marriage_gender=p_gender,marriage_enabled=coalesce(p_enabled,false) WHERE user_id=auth.uid();
 IF NOT FOUND THEN RAISE EXCEPTION 'Profile required'; END IF;
 IF NOT coalesce(p_enabled,false) THEN UPDATE public.lp_marriage_proposals SET state='cancelled' WHERE state='pending' AND (sender=auth.uid() OR recipient=auth.uid()); END IF;
END;$$;
CREATE OR REPLACE FUNCTION public.lp_marriage_inbox() RETURNS jsonb LANGUAGE sql SECURITY DEFINER SET search_path='' AS $$
 SELECT jsonb_build_object('gender',p.marriage_gender,'enabled',p.marriage_enabled,'married',EXISTS(SELECT 1 FROM public.lp_marriage_members m WHERE m.user_id=p.user_id),'proposals',coalesce((SELECT jsonb_agg(jsonb_build_object('id',q.id,'nickname',s.nickname,'login',s.login,'email',u.email) ORDER BY q.created_at) FROM public.lp_marriage_proposals q JOIN public.lp_chat_profiles s ON s.user_id=q.sender JOIN auth.users u ON u.id=q.sender WHERE q.recipient=p.user_id AND q.state='pending' AND q.created_at>now()-interval '24 hours' AND p.marriage_enabled AND s.marriage_enabled),'[]'::jsonb)) FROM public.lp_chat_profiles p WHERE p.user_id=auth.uid();
$$;
CREATE OR REPLACE FUNCTION public.lp_marriage_propose(p_message_id uuid,p_email_consent boolean) RETURNS void LANGUAGE plpgsql SECURITY DEFINER SET search_path='' AS $$
DECLARE me uuid:=auth.uid(); other uuid; a public.lp_chat_profiles%ROWTYPE; b public.lp_chat_profiles%ROWTYPE;
BEGIN
 IF me IS NULL OR p_email_consent IS DISTINCT FROM true THEN RAISE EXCEPTION 'Consent required'; END IF;
 SELECT user_id INTO other FROM public.lp_chat_messages WHERE id=p_message_id AND public.lp_chat_can_access(me,channel);
 IF other IS NULL OR other=me THEN RAISE EXCEPTION 'Invalid recipient'; END IF;
 PERFORM 1 FROM public.lp_chat_profiles WHERE user_id IN(me,other) ORDER BY user_id FOR UPDATE;
 SELECT * INTO a FROM public.lp_chat_profiles WHERE user_id=me; SELECT * INTO b FROM public.lp_chat_profiles WHERE user_id=other;
 IF a.marriage_enabled IS DISTINCT FROM true OR b.marriage_enabled IS DISTINCT FROM true OR a.marriage_gender IS NULL OR b.marriage_gender IS NULL OR a.marriage_gender=b.marriage_gender THEN RAISE EXCEPTION 'Both adults must opt in and be eligible'; END IF;
 IF EXISTS(SELECT 1 FROM public.lp_marriage_members WHERE user_id IN(me,other)) THEN RAISE EXCEPTION 'Already married'; END IF;
 IF a.last_proposal_at>now()-interval '15 minutes' THEN RAISE EXCEPTION 'Only one proposal per 15 minutes'; END IF;
 IF EXISTS(SELECT 1 FROM public.lp_marriage_proposals WHERE sender=me AND recipient=other AND state='pending' AND created_at>now()-interval '24 hours') THEN RAISE EXCEPTION 'Proposal already pending'; END IF;
 UPDATE public.lp_chat_profiles SET last_proposal_at=now() WHERE user_id=me;
 INSERT INTO public.lp_marriage_proposals(sender,recipient) VALUES(me,other);
END;$$;
CREATE OR REPLACE FUNCTION public.lp_marriage_answer(p_id uuid,p_accept boolean) RETURNS void LANGUAGE plpgsql SECURITY DEFINER SET search_path='' AS $$
DECLARE me uuid:=auth.uid(); q public.lp_marriage_proposals%ROWTYPE; a public.lp_chat_profiles%ROWTYPE; b public.lp_chat_profiles%ROWTYPE; mid uuid;
BEGIN
 IF me IS NULL OR p_accept IS NULL THEN RAISE EXCEPTION 'Access denied'; END IF;
 SELECT * INTO q FROM public.lp_marriage_proposals WHERE id=p_id AND recipient=me;
 IF NOT FOUND THEN RAISE EXCEPTION 'Proposal unavailable'; END IF;
 PERFORM 1 FROM public.lp_chat_profiles WHERE user_id IN(q.sender,me) ORDER BY user_id FOR UPDATE;
 SELECT * INTO q FROM public.lp_marriage_proposals WHERE id=p_id AND recipient=me FOR UPDATE;
 IF q.state<>'pending' OR q.created_at<=now()-interval '24 hours' THEN RAISE EXCEPTION 'Proposal expired or resolved'; END IF;
 IF NOT p_accept THEN UPDATE public.lp_marriage_proposals SET state='declined' WHERE id=p_id; RETURN; END IF;
 SELECT * INTO a FROM public.lp_chat_profiles WHERE user_id=q.sender; SELECT * INTO b FROM public.lp_chat_profiles WHERE user_id=me;
 IF a.marriage_enabled IS DISTINCT FROM true OR b.marriage_enabled IS DISTINCT FROM true OR a.marriage_gender IS NULL OR b.marriage_gender IS NULL OR a.marriage_gender=b.marriage_gender OR EXISTS(SELECT 1 FROM public.lp_marriage_members WHERE user_id IN(q.sender,me)) THEN RAISE EXCEPTION 'Participants no longer eligible'; END IF;
 INSERT INTO public.lp_marriages DEFAULT VALUES RETURNING id INTO mid;
 INSERT INTO public.lp_marriage_members(user_id,marriage_id) VALUES(q.sender,mid),(me,mid);
 UPDATE public.lp_marriage_proposals SET state='accepted' WHERE id=p_id;
 UPDATE public.lp_marriage_proposals SET state='cancelled' WHERE state='pending' AND (sender IN(q.sender,me) OR recipient IN(q.sender,me));
 INSERT INTO public.lp_chat_messages(user_id,channel,kind,body) VALUES(me,'general','marriage',a.nickname||' ❤️ '||b.nickname||' — Just married in Sun Chat!');
END;$$;
CREATE OR REPLACE FUNCTION public.lp_marriage_leave() RETURNS void LANGUAGE plpgsql SECURITY DEFINER SET search_path='' AS $$
DECLARE mid uuid;
BEGIN
 IF auth.uid() IS NULL THEN RAISE EXCEPTION 'Access denied'; END IF;
 SELECT marriage_id INTO mid FROM public.lp_marriage_members WHERE user_id=auth.uid();
 IF mid IS NOT NULL THEN DELETE FROM public.lp_marriages WHERE id=mid; END IF;
END;$$;
REVOKE ALL ON FUNCTION public.lp_marriage_settings(text,boolean),public.lp_marriage_inbox(),public.lp_marriage_propose(uuid,boolean),public.lp_marriage_answer(uuid,boolean),public.lp_marriage_leave() FROM PUBLIC,anon,authenticated;
GRANT EXECUTE ON FUNCTION public.lp_marriage_settings(text,boolean),public.lp_marriage_inbox(),public.lp_marriage_propose(uuid,boolean),public.lp_marriage_answer(uuid,boolean),public.lp_marriage_leave() TO authenticated;
NOTIFY pgrst,'reload schema';
COMMIT;