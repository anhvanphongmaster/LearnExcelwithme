-- AVP shared progress and saved-content state
-- Applied to the Learn Excel with Anhvanphong Supabase project.
create table if not exists public.avp_user_content_state (
  user_id uuid not null references auth.users(id) on delete cascade,
  content_id text not null,
  content_type text not null,
  title text not null default '',
  description text not null default '',
  target_url text not null default '',
  is_completed boolean not null default false,
  is_saved boolean not null default false,
  completed_at timestamptz,
  saved_at timestamptz,
  updated_at timestamptz not null default now(),
  primary key (user_id, content_id),
  constraint avp_user_content_state_id_check check (char_length(content_id) between 1 and 180),
  constraint avp_user_content_state_type_check check (content_type in ('knowledge','formula','shortcut','video','operation','workbook','reference'))
);
alter table public.avp_user_content_state enable row level security;
drop policy if exists "Users can read own content state" on public.avp_user_content_state;
create policy "Users can read own content state" on public.avp_user_content_state for select to authenticated using ((select auth.uid()) = user_id);
drop policy if exists "Users can insert own content state" on public.avp_user_content_state;
create policy "Users can insert own content state" on public.avp_user_content_state for insert to authenticated with check ((select auth.uid()) = user_id);
drop policy if exists "Users can update own content state" on public.avp_user_content_state;
create policy "Users can update own content state" on public.avp_user_content_state for update to authenticated using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);
drop policy if exists "Users can delete own content state" on public.avp_user_content_state;
create policy "Users can delete own content state" on public.avp_user_content_state for delete to authenticated using ((select auth.uid()) = user_id);
grant select, insert, update, delete on public.avp_user_content_state to authenticated;
revoke all on public.avp_user_content_state from anon;
