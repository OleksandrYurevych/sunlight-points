-- General Sun Chat whiteboard. No user attribution in public strokes.
create schema if not exists sun_draw_private;
revoke all on schema sun_draw_private from public,anon,authenticated;
grant usage on schema sun_draw_private to authenticated;
create table public.lp_chat_board_strokes(
 id bigint generated always as identity primary key,
 stroke_key uuid not null unique,
 tool text not null check (tool in ('brush','eraser')),
 color text not null check (color ~ '^#[0-9a-f]{6}$'),
 size integer not null check (size between 1 and 40),
 points jsonb not null check (jsonb_typeof(points)='array' and jsonb_array_length(points) between 1 and 96 and octet_length(points::text)<=3000),
 created_at timestamptz not null default clock_timestamp()
);
create index lp_chat_board_strokes_recent_idx on public.lp_chat_board_strokes(created_at);
alter table public.lp_chat_board_strokes enable row level security;
revoke all on public.lp_chat_board_strokes from public,anon,authenticated;
grant select on public.lp_chat_board_strokes to authenticated;
create policy chat_board_registered_read on public.lp_chat_board_strokes for select to authenticated
 using ((select public.lp_chat_can_access(auth.uid(),'general')));
create table sun_draw_private.rate(
 uid uuid primary key references public.lp_chat_profiles(user_id) on delete cascade,
 minute_start timestamptz not null,
 count integer not null check(count between 1 and 40),
 last_at timestamptz not null
);
alter table sun_draw_private.rate enable row level security;
revoke all on sun_draw_private.rate from public,anon,authenticated;
create function sun_draw_private.append_stroke(p_key uuid,p_tool text,p_color text,p_size integer,p_points jsonb)
 returns jsonb language plpgsql security definer set search_path='' as $$
declare u uuid:=auth.uid(); t timestamptz; r sun_draw_private.rate%rowtype; q jsonb; x jsonb; n integer; outrow public.lp_chat_board_strokes%rowtype;
begin
 if u is null or not public.lp_chat_can_access(u,'general') then raise exception 'Board access denied' using errcode='42501'; end if;
 if exists(select 1 from public.lp_chat_profiles where user_id=u and muted_until>now()) then raise exception 'Board temporarily muted' using errcode='42501'; end if;
 if p_key is null or p_tool is null or p_tool not in ('brush','eraser') or p_color is null or p_color !~ '^#[0-9a-fA-F]{6}$' or p_size is null or p_size not between 1 and 40 or p_points is null or jsonb_typeof(p_points)<>'array' or octet_length(p_points::text)>3000 then raise exception 'Invalid stroke' using errcode='22023';end if;
 if jsonb_array_length(p_points) not between 1 and 96 then raise exception 'Invalid stroke' using errcode='22023';end if;
 for q in select value from jsonb_array_elements(p_points) loop
  if jsonb_typeof(q)<>'array' then raise exception 'Invalid point' using errcode='22023';end if;
  if jsonb_array_length(q)<>2 then raise exception 'Invalid point' using errcode='22023';end if;
  for x in select value from jsonb_array_elements(q) loop
   if jsonb_typeof(x)<>'number' or x::text !~ '^[0-9]{1,5}$' then raise exception 'Invalid point' using errcode='22023';end if;
   if (x::text)::integer not between 0 and 10000 then raise exception 'Invalid point' using errcode='22023';end if;
  end loop;
 end loop;
 -- Serialize short, bounded writes. Rate and cap cannot be bypassed by concurrent clients.
 perform pg_advisory_xact_lock(811292135,1);
 if exists(select 1 from public.lp_chat_profiles where user_id=u and muted_until>now()) then raise exception 'Board temporarily muted' using errcode='42501'; end if;
 if not public.lp_chat_can_access(u,'general') then raise exception 'Board access denied' using errcode='42501';end if;
 select * into outrow from public.lp_chat_board_strokes where stroke_key=p_key;
 if found then return to_jsonb(outrow);end if;
 t:=clock_timestamp();
 select * into r from sun_draw_private.rate where uid=u;
 if found and (r.last_at>t-interval '500 milliseconds' or (r.minute_start>t-interval '1 minute' and r.count>=40)) then raise exception 'Board rate limit' using errcode='P0001';end if;
 select count(*) into n from public.lp_chat_board_strokes where created_at>t-interval '1 second';
 if n>=10 then raise exception 'Board busy' using errcode='P0001';end if;
 insert into sun_draw_private.rate(uid,minute_start,count,last_at) values(u,t,1,t)
 on conflict(uid) do update set minute_start=case when sun_draw_private.rate.minute_start<=t-interval '1 minute' then t else sun_draw_private.rate.minute_start end,count=case when sun_draw_private.rate.minute_start<=t-interval '1 minute' then 1 else sun_draw_private.rate.count+1 end,last_at=t;
 insert into public.lp_chat_board_strokes(stroke_key,tool,color,size,points,created_at) values(p_key,p_tool,lower(p_color),p_size,p_points,t) returning * into outrow;
 delete from public.lp_chat_board_strokes where id in(select id from public.lp_chat_board_strokes order by id desc offset 600);
 return to_jsonb(outrow);
end $$;
revoke all on function sun_draw_private.append_stroke(uuid,text,text,integer,jsonb) from public,anon,authenticated;
grant execute on function sun_draw_private.append_stroke(uuid,text,text,integer,jsonb) to authenticated;
create function public.lp_chat_board_append(p_key uuid,p_tool text,p_color text,p_size integer,p_points jsonb)
 returns jsonb language sql security invoker set search_path='' as $$select sun_draw_private.append_stroke(p_key,p_tool,p_color,p_size,p_points)$$;
revoke all on function public.lp_chat_board_append(uuid,text,text,integer,jsonb) from public,anon,authenticated;
grant execute on function public.lp_chat_board_append(uuid,text,text,integer,jsonb) to authenticated;
alter publication supabase_realtime add table public.lp_chat_board_strokes;