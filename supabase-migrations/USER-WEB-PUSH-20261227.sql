-- LearnExcelwithme: user Web Push + Admin chat notification delivery
-- Reuses the existing notification center, avp_chat_push_subscriptions table,
-- admin_push_events queue and admin-web-push Edge Function.

create or replace function public.avp_chat_remove_push_subscription(p_endpoint text)
returns jsonb
language plpgsql
security definer
set search_path = public
as $function$
declare
  v_uid uuid := auth.uid();
  v_removed integer := 0;
begin
  if v_uid is null then
    raise exception 'LOGIN_REQUIRED';
  end if;

  if nullif(btrim(p_endpoint), '') is null
     or left(lower(btrim(p_endpoint)), 8) <> 'https://' then
    raise exception 'PUSH_ENDPOINT_INVALID';
  end if;

  delete from public.avp_chat_push_subscriptions
  where user_id = v_uid
    and endpoint = btrim(p_endpoint);

  get diagnostics v_removed = row_count;

  return jsonb_build_object('ok', true, 'removed', v_removed);
end;
$function$;

revoke all on function public.avp_chat_remove_push_subscription(text) from public, anon;
grant execute on function public.avp_chat_remove_push_subscription(text) to authenticated;

create or replace function public.avp_emit_user_chat_notification()
returns trigger
language plpgsql
security definer
set search_path = public
as $function$
declare
  v_user_id uuid;
begin
  if new.sender_type <> 'admin' then
    return new;
  end if;

  select t.user_id
    into v_user_id
  from public.admin_chat_threads t
  where t.id = new.thread_id;

  if v_user_id is null then
    return new;
  end if;

  insert into public.user_notifications (
    user_id,
    type,
    title,
    content,
    source_type,
    source_id
  )
  values (
    v_user_id,
    'admin_chat',
    'Bạn có tin nhắn mới từ Admin',
    left(coalesce(new.body, ''), 5000),
    'admin_chat',
    new.thread_id
  );

  return new;
end;
$function$;

revoke all on function public.avp_emit_user_chat_notification() from public, anon, authenticated;

drop trigger if exists trg_avp_user_chat_notification on public.admin_chat_messages;
create trigger trg_avp_user_chat_notification
after insert on public.admin_chat_messages
for each row
when (new.sender_type = 'admin')
execute function public.avp_emit_user_chat_notification();

create or replace function public.avp_emit_user_notification_push_event()
returns trigger
language plpgsql
security definer
set search_path = public
as $function$
declare
  v_url text;
begin
  v_url := case
    when new.source_type = 'admin_chat'
      then 'index.html?avp-open-chat=1'
    else 'index.html?avp-open-notifications=1'
  end;

  insert into public.admin_push_events (
    event_type,
    title,
    body,
    target_url,
    tag,
    source_table,
    source_id
  )
  values (
    'user_notification',
    left(coalesce(nullif(btrim(new.title), ''), 'LearnExcelwithme có thông báo mới'), 180),
    left(coalesce(new.content, ''), 180),
    v_url,
    'avp-user-' || coalesce(nullif(new.type, ''), 'notification'),
    'user_notifications',
    new.id::text
  );

  return new;
end;
$function$;

revoke all on function public.avp_emit_user_notification_push_event() from public, anon, authenticated;

drop trigger if exists trg_avp_user_notification_push_event on public.user_notifications;
create trigger trg_avp_user_notification_push_event
after insert on public.user_notifications
for each row
execute function public.avp_emit_user_notification_push_event();

create or replace function public.avp_emit_system_notification_push_event()
returns trigger
language plpgsql
security definer
set search_path = public
as $function$
begin
  -- A future scheduled announcement is not pushed early.
  -- It remains visible in the existing notification center when starts_at is reached.
  if not coalesce(new.is_active, false)
     or coalesce(new.starts_at, now()) > now()
     or (new.expires_at is not null and new.expires_at <= now()) then
    return new;
  end if;

  insert into public.admin_push_events (
    event_type,
    title,
    body,
    target_url,
    tag,
    source_table,
    source_id
  )
  values (
    'system_notification',
    left(coalesce(nullif(btrim(new.title), ''), 'Thông báo mới từ LearnExcelwithme'), 180),
    left(coalesce(new.content, ''), 180),
    'index.html?avp-open-notifications=1&notification=' || new.id::text,
    'avp-system-' || new.id::text,
    'system_notifications',
    new.id::text
  );

  return new;
end;
$function$;

revoke all on function public.avp_emit_system_notification_push_event() from public, anon, authenticated;

drop trigger if exists trg_avp_system_notification_push_event on public.system_notifications;
create trigger trg_avp_system_notification_push_event
after insert on public.system_notifications
for each row
execute function public.avp_emit_system_notification_push_event();
