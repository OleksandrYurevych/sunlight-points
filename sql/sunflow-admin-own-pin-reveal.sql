-- Opt-in, owner-only SunFlow PIN display for an existing authenticated administrator.
-- Keep the original bcrypt verifier. Store a reversible PIN only after an explicit
-- request and a successful normal PIN check; never attempt to recover old hashes.
create table sunflow_private.pin_self_view (
 user_id uuid primary key references sunflow_private.pin_credentials(user_id) on delete cascade,
 vault_id uuid unique,
 requested_at timestamptz not null default now()
);
alter table sunflow_private.pin_self_view enable row level security;
revoke all on table sunflow_private.pin_self_view from public, anon, authenticated;

create function sunflow_private.pin_self_view_allowed() returns boolean
language sql stable security definer set search_path = ''
as $fn$
 select auth.uid() is not null
   and coalesce(auth.jwt()->>'is_anonymous','false') <> 'true'
   and public.is_sunpoints_admin()
   and exists (select 1 from auth.sessions s
               where s.user_id=auth.uid() and s.id::text=auth.jwt()->>'session_id'
                 and (s.not_after is null or s.not_after>now()))
$fn$;
revoke all on function sunflow_private.pin_self_view_allowed() from public, anon, authenticated;

-- Called only by the existing successful server-side verifier, while its per-user
-- credential row is locked. The helper is not executable by web clients.
create function sunflow_private.pin_self_view_capture(p_uid uuid,p_pin text) returns void
language plpgsql set search_path = ''
as $fn$
declare sid uuid;
begin
 if auth.uid() is distinct from p_uid or not sunflow_private.pin_self_view_allowed() then return; end if;
 if not exists(select 1 from sunflow_private.pin_self_view where user_id=p_uid and vault_id is null) then return; end if;
 if not exists(select 1 from sunflow_private.pin_credentials where user_id=p_uid and extensions.crypt(p_pin,pin_hash)=pin_hash) then return; end if;
 sid := vault.create_secret(p_pin,null,'SunFlow owner opt-in PIN display');
 update sunflow_private.pin_self_view set vault_id=sid where user_id=p_uid and vault_id is null;
 if not found then delete from vault.secrets where id=sid; end if;
end
$fn$;
revoke all on function sunflow_private.pin_self_view_capture(uuid,text) from public, anon, authenticated;

-- When the hash changes or credentials are removed, destroy the old encrypted
-- copy, retaining only the user's opt-in (on a PIN change).
create function sunflow_private.pin_self_view_cleanup() returns trigger
language plpgsql security definer set search_path = ''
as $fn$
declare sid uuid;
begin
 if tg_op='UPDATE' then
   if new.pin_hash is not distinct from old.pin_hash then return new; end if;
 end if;
 select vault_id into sid from sunflow_private.pin_self_view where user_id=old.user_id;
 if sid is not null then delete from vault.secrets where id=sid; end if;
 if tg_op='DELETE' then return old; end if;
 update sunflow_private.pin_self_view set vault_id=null where user_id=old.user_id;
 return new;
end
$fn$;
revoke all on function sunflow_private.pin_self_view_cleanup() from public, anon, authenticated;
create trigger sunflow_pin_self_view_cleanup before update of pin_hash or delete on sunflow_private.pin_credentials
for each row execute function sunflow_private.pin_self_view_cleanup();

-- No user identifier parameter: only the current user's private row can be read.
-- New opt-in is requested by clicking the display button, and the next ordinary
-- correct SunFlow PIN entry activates it; on subsequent clicks no PIN input is needed.
create function sunflow_private.pin_self_view_reveal() returns jsonb
language plpgsql security definer set search_path = ''
as $fn$
declare u uuid:=auth.uid(); credential sunflow_private.pin_credentials%rowtype; sid uuid; own_pin text;
begin
 if not sunflow_private.pin_self_view_allowed() then return jsonb_build_object('ok',false,'code','not_allowed'); end if;
 perform pg_catalog.pg_advisory_xact_lock(pg_catalog.hashtextextended('pin-reset:'||u::text,0));
 select * into credential from sunflow_private.pin_credentials where user_id=u for update;
 if not found then return jsonb_build_object('ok',false,'code','not_configured'); end if;
 if credential.locked_until>now() then return jsonb_build_object('ok',false,'code','locked','locked_until',credential.locked_until); end if;
 if exists(select 1 from sunflow_private.pin_reset_requests where user_id=u and completed_at is null and requested_at>now()-interval '24 hours') then return jsonb_build_object('ok',false,'code','reset_pending'); end if;
 insert into sunflow_private.pin_self_view(user_id) values(u) on conflict (user_id) do nothing;
 select vault_id into sid from sunflow_private.pin_self_view where user_id=u;
 if sid is null then return jsonb_build_object('ok',false,'code','needs_activation'); end if;
 select decrypted_secret into own_pin from vault.decrypted_secrets where id=sid;
 if own_pin is null or own_pin !~ '^[0-9]{4}$' or extensions.crypt(own_pin,credential.pin_hash) is distinct from credential.pin_hash then
   delete from vault.secrets where id=sid;
   update sunflow_private.pin_self_view set vault_id=null where user_id=u;
   return jsonb_build_object('ok',false,'code','needs_activation');
 end if;
 return jsonb_build_object('ok',true,'pin',own_pin);
end
$fn$;
revoke all on function sunflow_private.pin_self_view_reveal() from public, anon, authenticated;
grant execute on function sunflow_private.pin_self_view_reveal() to authenticated;
create function public.sunflow_pin_reveal() returns jsonb
language sql security invoker set search_path = ''
as $fn$ select sunflow_private.pin_self_view_reveal() $fn$;
revoke all on function public.sunflow_pin_reveal() from public, anon, authenticated;
grant execute on function public.sunflow_pin_reveal() to authenticated;

CREATE OR REPLACE FUNCTION public.sunflow_pin_verify(p_pin text)
 RETURNS jsonb
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO ''
AS $function$
declare u uuid:=auth.uid(); r sunflow_private.pin_credentials%rowtype; n integer; until_at timestamptz;
begin
 if u is null then raise exception 'Authentication required'; end if;
 select * into r from sunflow_private.pin_credentials where user_id=u for update;
 if not found then return jsonb_build_object('ok',false,'code','not_configured'); end if;
 if r.locked_until>now() then return jsonb_build_object('ok',false,'code','locked','locked_until',r.locked_until); end if;
 if p_pin is not null and p_pin ~ '^[0-9]{4}$' and extensions.crypt(p_pin,r.pin_hash)=r.pin_hash then
 update sunflow_private.pin_credentials set failures=0,locked_until=null where user_id=u;
 -- Enrollment is optional: an unavailable Vault must not prevent an ordinary PIN login.
 begin
   perform sunflow_private.pin_self_view_capture(u,p_pin);
 exception when others then null;
 end;
 return jsonb_build_object('ok',true);
 end if;
 n:=case when r.locked_until is not null then 1 else r.failures+1 end;
 until_at:=case when n>=5 then now()+interval '15 minutes' else null end;
 update sunflow_private.pin_credentials set failures=n,locked_until=until_at where user_id=u;
 return jsonb_build_object('ok',false,'code',case when n>=5 then 'locked' else 'incorrect' end,'remaining',5-n,'locked_until',until_at);
end $function$;

CREATE OR REPLACE FUNCTION public.sunflow_pin_status()
 RETURNS jsonb
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO ''
AS $function$
declare u uuid:=auth.uid();r sunflow_private.pin_credentials%rowtype;configured boolean;req timestamptz;fresh boolean;
begin
 if u is null then raise exception 'Authentication required';end if;
 select * into r from sunflow_private.pin_credentials where user_id=u;configured:=found;
 select max(requested_at) into req from sunflow_private.pin_reset_requests where user_id=u and completed_at is null and requested_at>now()-interval '24 hours';
 fresh:=req is not null and exists(select 1 from auth.sessions s where s.user_id=u and s.id::text=auth.jwt()->>'session_id' and s.created_at>=req and s.created_at>now()-interval '15 minutes');
 return jsonb_build_object('configured',configured and not fresh,'reset_pending',req is not null,'reset_ready',fresh,'self_reveal_allowed',sunflow_private.pin_self_view_allowed(),'locked_until',case when not fresh and r.locked_until>now() then r.locked_until else null end);
end $function$;
