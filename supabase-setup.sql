-- Supabase SQL Editor で実行する
create table if not exists public.habit_data (
  user_id uuid primary key references auth.users(id) on delete cascade,
  data jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);
alter table public.habit_data enable row level security;
drop policy if exists "Users can read own habit data" on public.habit_data;
drop policy if exists "Users can insert own habit data" on public.habit_data;
drop policy if exists "Users can update own habit data" on public.habit_data;
create policy "Users can read own habit data" on public.habit_data for select using (auth.uid() = user_id);
create policy "Users can insert own habit data" on public.habit_data for insert with check (auth.uid() = user_id);
create policy "Users can update own habit data" on public.habit_data for update using (auth.uid() = user_id) with check (auth.uid() = user_id);
