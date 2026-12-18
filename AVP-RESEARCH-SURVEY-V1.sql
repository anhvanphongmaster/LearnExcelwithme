-- AVP Research Survey V1
-- Anonymous by design; one submission per stored browser visitor UUID.
-- Public visitors can INSERT only. SELECT is restricted to authenticated Admin profiles.
create table if not exists public.avp_research_survey_responses (
  id bigint generated always as identity primary key,
  visitor_id uuid not null unique,
  occupation text not null check (occupation in ('office','factory','quality','business','student','other')),
  problem_category text not null check (problem_category in ('excel_data','reporting','task_tracking','sales_inventory','quality_process','personal_admin','other')),
  frequency text not null check (frequency in ('daily','several_weekly','weekly','occasional')),
  current_method text not null check (current_method in ('excel','sheets','paper','software','ai','mixed','other')),
  impact text not null check (impact in ('time','errors','money','stress','minor')),
  pay_intent text not null check (pay_intent in ('yes','free_then_paid','free_only','company_pays','unsure')),
  problem_detail text not null check (char_length(btrim(problem_detail)) between 10 and 1500),
  source_path text not null default '/' check (char_length(source_path) <= 240),
  created_at timestamptz not null default now()
);

alter table public.avp_research_survey_responses enable row level security;
revoke all on table public.avp_research_survey_responses from anon, authenticated;
grant insert on table public.avp_research_survey_responses to anon, authenticated;
grant select on table public.avp_research_survey_responses to authenticated;

drop policy if exists "Public can submit AVP research survey" on public.avp_research_survey_responses;
create policy "Public can submit AVP research survey"
  on public.avp_research_survey_responses for insert to anon, authenticated
  with check (true);

drop policy if exists "Admins can read AVP research survey" on public.avp_research_survey_responses;
create policy "Admins can read AVP research survey"
  on public.avp_research_survey_responses for select to authenticated
  using (exists (
    select 1 from public.profiles p
    where p.id = (select auth.uid()) and p.is_admin is true
  ));

create index if not exists avp_research_survey_created_at_idx
  on public.avp_research_survey_responses (created_at desc);
create index if not exists avp_research_survey_problem_category_idx
  on public.avp_research_survey_responses (problem_category);
