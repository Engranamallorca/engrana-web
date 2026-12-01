-- =====================================================================
-- Engrana · 0006 · Endurecimiento: las funciones de ayuda no se pueden
-- llamar sin sesión (aviso del Security Advisor de Supabase).
-- get_invitation sigue siendo pública a propósito (página de invitación).
-- =====================================================================
revoke execute on function public.is_superadmin() from public, anon;
revoke execute on function public.is_member(uuid) from public, anon;
revoke execute on function public.has_role(uuid, public.member_role[]) from public, anon;
revoke execute on function public.has_module(uuid, text) from public, anon;
revoke execute on function public.org_writable(uuid) from public, anon;
revoke execute on function public.get_seat_usage(uuid) from public, anon;

grant execute on function public.is_superadmin() to authenticated;
grant execute on function public.is_member(uuid) to authenticated;
grant execute on function public.has_role(uuid, public.member_role[]) to authenticated;
grant execute on function public.has_module(uuid, text) to authenticated;
grant execute on function public.org_writable(uuid) to authenticated;
