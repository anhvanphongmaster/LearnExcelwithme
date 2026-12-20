-- Persist a one-time survey invitation dismissal per authenticated account.
create table if not exists public.avp_research_survey_invites (
  user_id uuid primary key references auth.users(id) on delete cascade,
  dismissed_at timestamptz not null default now()
);
alter table public.avp_research_survey_invites enable row level security;
revoke all on table public.avp_research_survey_invites from anon, authenticated;

create or replace function public.avp_research_survey_status()
returns jsonb language plpgsql stable security definer
set search_path = public, pg_temp
as $$
declare v_uid uuid := auth.uid();
begin
  if v_uid is null then
    return jsonb_build_object('authenticated', false, 'has_submission', false, 'has_dismissed', false);
  end if;
  return jsonb_build_object(
    'authenticated', true,
    'has_submission', exists(select 1 from public.avp_research_survey_responses s where s.user_id = v_uid),
    'has_dismissed', exists(select 1 from public.avp_research_survey_invites i where i.user_id = v_uid)
  );
end;
$$;
revoke all on function public.avp_research_survey_status() from public, anon;
grant execute on function public.avp_research_survey_status() to authenticated;

create or replace function public.avp_research_survey_dismiss()
returns jsonb language plpgsql security definer
set search_path = public, pg_temp
as $$
declare v_uid uuid := auth.uid();
begin
  if v_uid is null then raise exception 'Authentication required'; end if;
  insert into public.avp_research_survey_invites(user_id) values (v_uid)
  on conflict (user_id) do nothing;
  return jsonb_build_object('dismissed', true);
end;
$$;
revoke all on function public.avp_research_survey_dismiss() from public, anon;
grant execute on function public.avp_research_survey_dismiss() to authenticated;
