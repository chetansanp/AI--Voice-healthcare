-- MediVoice AI Supabase Schema
-- Run this in your Supabase SQL Editor to enable persistent user preferences & consultation logs.

create table if not exists public.user_profiles (
  id uuid references auth.users on delete cascade primary key,
  full_name text,
  preferred_language text not null default 'en',
  font_scale text not null default 'normal',
  auto_speak boolean not null default true,
  simple_mode boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.consultations (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references auth.users on delete cascade not null,
  language_code text not null,
  question text not null,
  response text not null,
  is_emergency boolean not null default false,
  created_at timestamptz not null default now()
);

alter table public.user_profiles enable row level security;
alter table public.consultations enable row level security;

create policy "Users can view own profile"
  on public.user_profiles for select
  using (auth.uid() = id);

create policy "Users can upsert own profile"
  on public.user_profiles for all
  using (auth.uid() = id);

create policy "Users can view own consultations"
  on public.consultations for select
  using (auth.uid() = user_id);

create policy "Users can insert own consultations"
  on public.consultations for insert
  with check (auth.uid() = user_id);
