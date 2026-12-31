-- Shared special-chat notification metadata only; no body, sender, nickname or message payload.
create schema sun_chat_sound_private;
revoke all on schema sun_chat_sound_private from public,anon,authenticated;
grant usage on schema sun_chat_sound_private to authenticated;
create function sun_chat_sound_private.latest() returns jsonb
language sql stable security definer set search_path='' as $$
with permitted as materialized (
 select room from unnest(array['vip','moderators','moderators_private','managers']::text[]) as room
 where auth.uid() is not null and public.lp_chat_can_access(auth.uid(),room)
)
select coalesce(jsonb_agg(jsonb_build_object('channel',p.room,'id',m.id,'created_at',m.created_at) order by p.room),'[]'::jsonb)
from permitted p
left join lateral (
 select s.id,s.created_at from public.lp_chat_messages s
 where s.channel=p.room and s.kind='text' and s.user_id<>auth.uid()
 and s.created_at>=now()-interval '2 minutes'
 order by s.created_at desc,s.id desc limit 1
) m on true
$$;
revoke all on function sun_chat_sound_private.latest() from public,anon,authenticated;
grant execute on function sun_chat_sound_private.latest() to authenticated;
create function public.lp_chat_special_sound_latest() returns jsonb
language sql stable security invoker set search_path='' as $$
select sun_chat_sound_private.latest()
$$;
revoke all on function public.lp_chat_special_sound_latest() from public,anon,authenticated;
grant execute on function public.lp_chat_special_sound_latest() to authenticated;