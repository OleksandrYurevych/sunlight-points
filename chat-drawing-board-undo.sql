-- Private ownership is recorded only for future INSERTs; no attribution/backfill of legacy strokes.
create table sun_draw_private.owners(
 stroke_id bigint primary key references public.lp_chat_board_strokes(id) on delete cascade,
 uid uuid not null references public.lp_chat_profiles(user_id) on delete cascade
);
create index sun_draw_owners_latest_idx on sun_draw_private.owners(uid,stroke_id desc);
alter table sun_draw_private.owners enable row level security;
revoke all on sun_draw_private.owners from public,anon,authenticated;
create function sun_draw_private.record_owner() returns trigger language plpgsql security definer set search_path='' as $$
declare u uuid:=auth.uid();
begin
 if u is not null and public.lp_chat_can_access(u,'general') then
  insert into sun_draw_private.owners(stroke_id,uid) values(new.id,u);
 end if;
 return new;
end $$;
revoke all on function sun_draw_private.record_owner() from public,anon,authenticated;
create trigger lp_chat_board_record_owner after insert on public.lp_chat_board_strokes
 for each row execute function sun_draw_private.record_owner();

-- Bounded per-account idempotency ledger. No foreign key to deleted strokes: only ID/status retained.
create table sun_draw_private.undo_requests(
 uid uuid not null references public.lp_chat_profiles(user_id) on delete cascade,
 request_id uuid not null,
 removed_id bigint,
 status text not null check(status in ('undone','nothing','not_latest')),
 created_at timestamptz not null default clock_timestamp(),
 primary key(uid,request_id),
 check((status='undone')=(removed_id is not null))
);
create index sun_draw_undo_recent_idx on sun_draw_private.undo_requests(uid,created_at desc,request_id desc);
alter table sun_draw_private.undo_requests enable row level security;
revoke all on sun_draw_private.undo_requests from public,anon,authenticated;

create function sun_draw_private.undo_latest(p_request uuid,p_expected uuid default null)
 returns jsonb language plpgsql security definer set search_path='' as $$
declare u uuid:=auth.uid(); t timestamptz; rate_row sun_draw_private.rate%rowtype;
 prior sun_draw_private.undo_requests%rowtype; target_id bigint; target_key uuid; removed bigint; result_status text;
begin
 if u is null or not public.lp_chat_can_access(u,'general') then raise exception 'Board access denied' using errcode='42501';end if;
 if p_request is null then raise exception 'Invalid undo request' using errcode='22023';end if;
 if exists(select 1 from public.lp_chat_profiles where user_id=u and muted_until>now()) then raise exception 'Board temporarily muted' using errcode='42501';end if;
 perform pg_advisory_xact_lock(811292135,1);
 if not public.lp_chat_can_access(u,'general') then raise exception 'Board access denied' using errcode='42501';end if;
 if exists(select 1 from public.lp_chat_profiles where user_id=u and muted_until>now()) then raise exception 'Board temporarily muted' using errcode='42501';end if;
 select * into prior from sun_draw_private.undo_requests where uid=u and request_id=p_request;
 if found then return jsonb_build_object('status',prior.status,'removed_id',prior.removed_id);end if;
 t:=clock_timestamp();
 select * into rate_row from sun_draw_private.rate where uid=u;
 if found and (rate_row.last_at>t-interval '500 milliseconds' or (rate_row.minute_start>t-interval '1 minute' and rate_row.count>=40)) then raise exception 'Board rate limit' using errcode='P0001';end if;
 insert into sun_draw_private.rate(uid,minute_start,count,last_at) values(u,t,1,t)
 on conflict(uid) do update set minute_start=case when sun_draw_private.rate.minute_start<=t-interval '1 minute' then t else sun_draw_private.rate.minute_start end,count=case when sun_draw_private.rate.minute_start<=t-interval '1 minute' then 1 else sun_draw_private.rate.count+1 end,last_at=t;
 select o.stroke_id,s.stroke_key into target_id,target_key
 from sun_draw_private.owners o join public.lp_chat_board_strokes s on s.id=o.stroke_id
 where o.uid=u order by o.stroke_id desc limit 1;
 if target_id is null then result_status:='nothing';
 elsif p_expected is not null and target_key<>p_expected then result_status:='not_latest';
 else
  delete from public.lp_chat_board_strokes s where s.id=target_id and exists(select 1 from sun_draw_private.owners o where o.stroke_id=s.id and o.uid=u) returning s.id into removed;
  result_status:=case when removed is null then 'nothing' else 'undone' end;
 end if;
 insert into sun_draw_private.undo_requests(uid,request_id,removed_id,status,created_at) values(u,p_request,removed,result_status,t);
 delete from sun_draw_private.undo_requests where uid=u and request_id in (
  select request_id from sun_draw_private.undo_requests where uid=u order by created_at desc,request_id desc offset 80);
 return jsonb_build_object('status',result_status,'removed_id',removed);
end $$;
revoke all on function sun_draw_private.undo_latest(uuid,uuid) from public,anon,authenticated;
grant execute on function sun_draw_private.undo_latest(uuid,uuid) to authenticated;
create function public.lp_chat_board_undo(p_request uuid,p_expected uuid default null)
 returns jsonb language sql security invoker set search_path='' as $$
 select sun_draw_private.undo_latest(p_request,p_expected)
 $$;
revoke all on function public.lp_chat_board_undo(uuid,uuid) from public,anon,authenticated;
grant execute on function public.lp_chat_board_undo(uuid,uuid) to authenticated;