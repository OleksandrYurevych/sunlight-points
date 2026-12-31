-- The existing membership helper deliberately has no authenticated EXECUTE.
-- Restricted no-argument wrapper only checks the caller, never any supplied user or channel.
create function sun_draw_private.can_read_board() returns boolean
 language sql stable security definer set search_path='' as $$
 select auth.uid() is not null and public.lp_chat_can_access(auth.uid(),'general')
 $$;
revoke all on function sun_draw_private.can_read_board() from public,anon,authenticated;
grant execute on function sun_draw_private.can_read_board() to authenticated;
alter policy chat_board_registered_read on public.lp_chat_board_strokes
 to authenticated using ((select sun_draw_private.can_read_board()));