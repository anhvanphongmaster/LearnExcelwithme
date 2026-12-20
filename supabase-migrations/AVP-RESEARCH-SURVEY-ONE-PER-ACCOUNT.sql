-- Enforce at most one research survey response per authenticated account.
-- Existing rows are retained; this partial unique index does not constrain legacy anonymous rows.
create unique index if not exists avp_research_survey_one_per_user_uidx
on public.avp_research_survey_responses (user_id)
where user_id is not null;
