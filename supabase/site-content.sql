-- =====================================================================
-- ADDITIVE migration: editable page content ("Site Content" editor).
-- SAFE for existing data — only adds a new table + policies. No deletes.
-- Run once in Supabase → SQL Editor. Requires upgrade-auth.sql first
-- (it uses is_approved()).
-- =====================================================================

create table if not exists public.site_content (
  key        text primary key,
  data       jsonb not null default '{}'::jsonb,
  updated_at timestamptz default now()
);

alter table public.site_content enable row level security;

-- Anyone can read page content (it is public text on the website)
drop policy if exists "site_content read" on public.site_content;
create policy "site_content read" on public.site_content for select using (true);

-- Only approved staff can change it
drop policy if exists "site_content manage" on public.site_content;
create policy "site_content manage" on public.site_content for all to authenticated
  using (public.is_approved(auth.uid())) with check (public.is_approved(auth.uid()));
