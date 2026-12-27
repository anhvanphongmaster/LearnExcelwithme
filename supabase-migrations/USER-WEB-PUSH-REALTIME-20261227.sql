-- Enable immediate in-app notification refresh with narrowly scoped SELECT policies.

drop policy if exists user_notifications_select_own on public.user_notifications;
create policy user_notifications_select_own
on public.user_notifications
for select
to authenticated
using (user_id = auth.uid());

drop policy if exists system_notifications_select_active_audience on public.system_notifications;
create policy system_notifications_select_active_audience
on public.system_notifications
for select
to authenticated
using (
  is_active is true
  and starts_at <= now()
  and (expires_at is null or expires_at > now())
  and (
    target_type = 'all'
    or (target_type = 'user' and target_user_id = auth.uid())
  )
);

grant select on public.user_notifications to authenticated;
grant select on public.system_notifications to authenticated;

do $migration$
begin
  if exists (
    select 1 from pg_publication where pubname = 'supabase_realtime'
  ) then
    if not exists (
      select 1 from pg_publication_tables
      where pubname = 'supabase_realtime'
        and schemaname = 'public'
        and tablename = 'user_notifications'
    ) then
      alter publication supabase_realtime add table public.user_notifications;
    end if;

    if not exists (
      select 1 from pg_publication_tables
      where pubname = 'supabase_realtime'
        and schemaname = 'public'
        and tablename = 'system_notifications'
    ) then
      alter publication supabase_realtime add table public.system_notifications;
    end if;
  end if;
end;
$migration$;
