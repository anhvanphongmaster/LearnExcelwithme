-- Bind one browser push endpoint to the currently authenticated account only.
-- This prevents a shared browser endpoint from remaining attached to a previous account.

create or replace function public.avp_chat_save_push_subscription(
  p_endpoint text,
  p_p256dh text,
  p_auth text,
  p_role text,
  p_thread_id text default null
)
returns void
language plpgsql
security definer
set search_path = public
as $function$
declare
  v_uid uuid := auth.uid();
  v_endpoint text := nullif(btrim(p_endpoint), '');
  v_p256dh text := nullif(btrim(p_p256dh), '');
  v_auth text := nullif(btrim(p_auth), '');
begin
  if v_uid is null then
    raise exception 'LOGIN_REQUIRED';
  end if;

  if p_role not in ('user', 'admin') then
    raise exception 'INVALID_PUSH_ROLE';
  end if;

  if p_role = 'admin'
     and not coalesce(public.is_admin_user(), false) then
    raise exception 'ADMIN_ONLY';
  end if;

  if v_endpoint is null
     or left(lower(v_endpoint), 8) <> 'https://' then
    raise exception 'PUSH_ENDPOINT_HTTPS_REQUIRED';
  end if;

  if v_p256dh is null or v_auth is null then
    raise exception 'PUSH_KEYS_MISSING';
  end if;

  -- A push endpoint identifies one browser installation. Reassign it to the
  -- account currently enabling notifications instead of retaining old owners.
  delete from public.avp_chat_push_subscriptions
  where endpoint = v_endpoint
    and user_id <> v_uid;

  insert into public.avp_chat_push_subscriptions (
    user_id,
    endpoint,
    p256dh,
    auth_key,
    role,
    thread_id,
    updated_at
  )
  values (
    v_uid,
    v_endpoint,
    v_p256dh,
    v_auth,
    p_role,
    p_thread_id,
    now()
  )
  on conflict (user_id, endpoint)
  do update set
    p256dh = excluded.p256dh,
    auth_key = excluded.auth_key,
    role = excluded.role,
    thread_id = excluded.thread_id,
    updated_at = now();
end;
$function$;

revoke all on function public.avp_chat_save_push_subscription(text,text,text,text,text) from public, anon;
grant execute on function public.avp_chat_save_push_subscription(text,text,text,text,text) to authenticated;
