-- Retire the legacy Excel Dictionary analytics module.
-- The shared analytics_events table remains in place for active site analytics.
begin;
delete from public.analytics_events
where event_name in (
  'excel_dictionary_open',
  'excel_dictionary_search',
  'excel_dictionary_detail_open'
);
drop function if exists public.admin_feature_usage_summary(integer);
commit;
