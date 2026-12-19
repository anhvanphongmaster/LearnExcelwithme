# Backend Preservation Inventory

Snapshot date: 2026-12-19
Supabase project: Learn Excel with Anhvanphong
Project ref: `itnnbyhlpfredaqyhlpr`
Status: ACTIVE_HEALTHY

## Preservation boundary
This inventory is read-only. It records the backend surface discovered for the frontend rebuild. No schema, row, policy, auth, storage, migration, or function was changed.

## Database snapshot
- Public tables discovered: 62
- Tables with non-zero reported rows: 45
- Sum of reported table row estimates/counts: 235,694
- RLS enabled: 62/62

## Public tables
| Table | Reported rows | RLS |
|---|---:|---|
| `public.profiles` | 1,608 | Enabled |
| `public.user_progress` | 304 | Enabled |
| `public.analytics_events` | 225,278 | Enabled |
| `public.user_file_submissions` | 1 | Enabled |
| `public.race_plays` | 666 | Enabled |
| `public.practice_votes` | 97 | Enabled |
| `public.race_leaderboard` | 0 | Enabled |
| `public.account_names` | 1,301 | Enabled |
| `public.practice_topic_votes` | 18 | Enabled |
| `public.admin_chat_threads` | 1,608 | Enabled |
| `public.admin_chat_messages` | 1,647 | Enabled |
| `public.admin_chat_daily_greetings` | 182 | Enabled |
| `public.download_assets` | 143 | Enabled |
| `public.practice_library` | 100 | Enabled |
| `public.race_rankings_v2` | 0 | Enabled |
| `public.race_rankings_v4` | 0 | Enabled |
| `public.avp_chat_reactions` | 13 | Enabled |
| `public.site_reviews` | 211 | Enabled |
| `public.avp_chat_student_read_state` | 162 | Enabled |
| `public.avp_chat_auto_reply_settings` | 1 | Enabled |
| `public.avp_chat_admin_presence` | 1 | Enabled |
| `public.avp_chat_push_subscriptions` | 0 | Enabled |
| `public.avp_ai_sessions` | 59 | Enabled |
| `public.avp_ai_messages` | 197 | Enabled |
| `public.community_questions` | 0 | Enabled |
| `public.community_answers` | 0 | Enabled |
| `public.community_answer_votes` | 0 | Enabled |
| `public.community_answer_ratings` | 0 | Enabled |
| `public.user_notifications` | 0 | Enabled |
| `public.system_notifications` | 7 | Enabled |
| `public.system_notification_reads` | 194 | Enabled |
| `public.community_certificates` | 0 | Enabled |
| `public.community_user_profiles` | 8 | Enabled |
| `public.community_reports` | 0 | Enabled |
| `public.practice_grader_results` | 684 | Enabled |
| `public.practice_grader_profiles` | 1 | Enabled |
| `public.practice_grader_lessons` | 108 | Enabled |
| `public.practice_grader_appeals` | 0 | Enabled |
| `public.admin_push_subscriptions` | 4 | Enabled |
| `public.admin_push_events` | 269 | Enabled |
| `public.weekly_league_scores` | 0 | Enabled |
| `public.avp_ai_quota_usage_v77` | 73 | Enabled |
| `public.site_maintenance` | 1 | Enabled |
| `public.practice_grader_stars` | 17 | Enabled |
| `public.practice_grader_star_notifs` | 21 | Enabled |
| `public.professional_track_activity_days` | 622 | Enabled |
| `public.professional_track_applications` | 0 | Enabled |
| `public.youtube_projects` | 1 | Enabled |
| `public.professional_track_cases_v2` | 13 | Enabled |
| `public.professional_track_case_submissions_v2` | 1 | Enabled |
| `public.tiktok_topics_v1` | 6 | Enabled |
| `public.tiktok_lessons_v1` | 32 | Enabled |
| `public.homework_lessons_v1` | 3 | Enabled |
| `public.arena_rankings_v1` | 15 | Enabled |
| `public.learning_leaderboard_legacy_archive_20261004` | 0 | Enabled |
| `public.content_items_v1` | 0 | Enabled |
| `public.content_audits_v1` | 0 | Enabled |
| `public.office_quest_applications` | 4 | Enabled |
| `public.learner_progress_v1` | 1 | Enabled |
| `public.admin_project_workspaces_v1` | 1 | Enabled |
| `public.admin_project_events_v1` | 2 | Enabled |
| `public.avp_research_survey_responses` | 9 | Enabled |

## Active Edge Functions
| Function | Version | Verify JWT |
|---|---:|---|
| `content-generator` | 1 | Yes |
| `ai-chat` | 12 | Yes |
| `professional-grader` | 7 | Yes |
| `tool-download` | 4 | Yes |
| `admin-web-push` | 4 | No |

## Migration history
- Applied migrations discovered: 79
- Latest migration: `20261218154751 — enable_avp_survey_realtime`
- Migrations are historical evidence, not instructions to re-run them during frontend rebuild.

## Integration rule
Before wiring a frontend module, map its actual calls to tables, RPCs, Edge Functions, storage buckets, auth requirements, and RLS policies. The table inventory alone does not prove that a table is used by the current site.
