-- TriageWise schema (all objects prefixed tw_ so they never collide with other apps in a shared project). Run once in Supabase Dashboard > SQL Editor.
create extension if not exists pgcrypto;

create table if not exists public.tw_profiles (
  id uuid primary key references auth.users on delete cascade,
  full_name text, company text,
  plan text not null default 'free' check (plan in ('free','starter','growth','scale')),
  credits_limit int not null default 25, credits_used int not null default 0,
  plan_renews_at timestamptz, created_at timestamptz not null default now()
);
create table if not exists public.tw_tickets (
  id uuid primary key default gen_random_uuid(), user_id uuid not null references auth.users on delete cascade,
  customer_email text, subject text not null, body text not null,
  category text, priority text, sentiment text, confidence numeric, team text, tags text[] default '{}',
  summary text, suggested_reply text, engine text, status text not null default 'open' check (status in ('open','pending','resolved')),
  created_at timestamptz not null default now()
);
create table if not exists public.tw_triage_rules (
  id uuid primary key default gen_random_uuid(), user_id uuid not null references auth.users on delete cascade,
  keyword text not null, category text, priority text, team text, enabled boolean not null default true, created_at timestamptz not null default now()
);
create table if not exists public.tw_knowledge_articles (
  id uuid primary key default gen_random_uuid(), user_id uuid not null references auth.users on delete cascade,
  title text not null, body text not null, created_at timestamptz not null default now()
);
create table if not exists public.tw_payment_claims (
  id uuid primary key default gen_random_uuid(), user_id uuid not null references auth.users on delete cascade,
  plan text not null check (plan in ('starter','growth','scale')), order_ref text not null,
  status text not null default 'pending' check (status in ('pending','verified','rejected')),
  created_at timestamptz not null default now(), verified_at timestamptz
);
create table if not exists public.tw_notifications (
  id uuid primary key default gen_random_uuid(), user_id uuid not null references auth.users on delete cascade,
  title text not null, body text, read boolean not null default false, created_at timestamptz not null default now()
);
create table if not exists public.tw_contact_requests (
  id uuid primary key default gen_random_uuid(), kind text, name text, email text, company text, message text, created_at timestamptz not null default now()
);

alter table public.tw_profiles enable row level security;
alter table public.tw_tickets enable row level security;
alter table public.tw_triage_rules enable row level security;
alter table public.tw_knowledge_articles enable row level security;
alter table public.tw_payment_claims enable row level security;
alter table public.tw_notifications enable row level security;
alter table public.tw_contact_requests enable row level security;

drop policy if exists "tw own profile insert" on public.tw_profiles;
create policy "tw own profile insert" on public.tw_profiles for insert with check (auth.uid() = id and plan = 'free' and credits_used = 0 and credits_limit = 25);
drop policy if exists "tw own profile read" on public.tw_profiles;
create policy "tw own profile read" on public.tw_profiles for select using (auth.uid() = id);
-- Users may edit only name/company; plan & credit columns are protected by the trigger below.
drop policy if exists "tw own profile update" on public.tw_profiles;
create policy "tw own profile update" on public.tw_profiles for update using (auth.uid() = id);
drop policy if exists "tw own tickets" on public.tw_tickets;
create policy "tw own tickets" on public.tw_tickets for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
drop policy if exists "tw own rules" on public.tw_triage_rules;
create policy "tw own rules" on public.tw_triage_rules for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
drop policy if exists "tw own kb" on public.tw_knowledge_articles;
create policy "tw own kb" on public.tw_knowledge_articles for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
drop policy if exists "tw own claims read" on public.tw_payment_claims;
create policy "tw own claims read" on public.tw_payment_claims for select using (auth.uid() = user_id);
drop policy if exists "tw own claims insert" on public.tw_payment_claims;
create policy "tw own claims insert" on public.tw_payment_claims for insert with check (auth.uid() = user_id and status = 'pending');
drop policy if exists "tw own notifications" on public.tw_notifications;
create policy "tw own notifications" on public.tw_notifications for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
drop policy if exists "tw anyone can submit contact" on public.tw_contact_requests;
create policy "tw anyone can submit contact" on public.tw_contact_requests for insert with check (true);

-- Block clients from changing plan/credit columns (only service role / security-definer functions can).
create or replace function public.tw_protect_profile_columns() returns trigger language plpgsql as $$
begin
  if auth.role() <> 'service_role' and current_user not in ('postgres','supabase_admin') then
    new.plan := old.plan; new.credits_limit := old.credits_limit; new.credits_used := old.credits_used; new.plan_renews_at := old.plan_renews_at;
  end if;
  return new;
end $$;
drop trigger if exists tw_protect_profile on public.tw_profiles;
create trigger tw_protect_profile before update on public.tw_profiles for each row execute function public.tw_protect_profile_columns();

-- Atomic credit consumption (enforces the usage limit server-side).
create or replace function public.tw_consume_credit() returns boolean language plpgsql security definer set search_path = public as $$
declare ok boolean;
begin
  update public.tw_profiles set credits_used = credits_used + 1 where id = auth.uid() and credits_used < credits_limit returning true into ok;
  return coalesce(ok, false);
end $$;
grant execute on function public.tw_consume_credit() to authenticated;

-- NOTE: no trigger on auth.users on purpose (this Supabase project may be shared).
-- The app creates the tw_profiles row on first dashboard load.
