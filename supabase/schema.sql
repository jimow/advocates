-- =====================================================================
-- Adan Kulow & Associates Advocates — Supabase schema (Next.js)
-- Safe to run multiple times. Run in Supabase → SQL Editor → New query.
-- =====================================================================
create extension if not exists "pgcrypto";

-- ---------- Content tables ----------
create table if not exists public.news (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  title text not null,
  category text default 'Firm News',
  excerpt text, body text, author text,
  cover_color text default '#12305a',
  status text not null default 'published' check (status in ('published','draft')),
  published_at date default now(),
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);
create table if not exists public.articles (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  title text not null,
  category text default 'General',
  excerpt text, body text, author text, read_minutes int,
  cover_color text default '#12305a',
  status text not null default 'published' check (status in ('published','draft')),
  published_at date default now(),
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);
create table if not exists public.documents (
  id uuid primary key default gen_random_uuid(),
  title text not null, category text default 'Firm Forms',
  description text, file_url text, file_type text default 'PDF', file_size text,
  created_at timestamptz default now()
);
create table if not exists public.consultations (
  id uuid primary key default gen_random_uuid(),
  name text not null, email text not null, phone text,
  practice_area text, subject text, message text,
  source text default 'consultation', handled boolean default false,
  created_at timestamptz default now()
);

-- ---------- Staff profiles (roles + approval) ----------
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  email text,
  full_name text,
  role text not null default 'staff' check (role in ('admin','staff')),
  approved boolean not null default false,
  created_at timestamptz default now()
);

-- ---------- Helper functions (SECURITY DEFINER avoids RLS recursion) ----------
create or replace function public.is_approved(uid uuid)
returns boolean language sql security definer set search_path = public stable as $$
  select exists (select 1 from public.profiles where id = uid and approved);
$$;

create or replace function public.is_admin(uid uuid)
returns boolean language sql security definer set search_path = public stable as $$
  select exists (select 1 from public.profiles where id = uid and approved and role = 'admin');
$$;

-- True while no approved admin exists yet → /install is open
create or replace function public.installation_open()
returns boolean language sql security definer set search_path = public stable as $$
  select not exists (select 1 from public.profiles where role = 'admin' and approved);
$$;
grant execute on function public.installation_open() to anon, authenticated;

-- The first authenticated user can claim admin (only while none exists)
create or replace function public.claim_first_admin()
returns text language plpgsql security definer set search_path = public as $$
declare uid uuid := auth.uid();
begin
  if uid is null then return 'not-authenticated'; end if;
  if exists (select 1 from public.profiles where role='admin' and approved) then
    return 'already-installed';
  end if;
  insert into public.profiles (id, email, role, approved)
  values (uid, (select email from auth.users where id = uid), 'admin', true)
  on conflict (id) do update set role = 'admin', approved = true;
  return 'ok';
end; $$;
grant execute on function public.claim_first_admin() to authenticated;

-- Auto-create a (pending) profile whenever a new auth user signs up
create or replace function public.handle_new_user()
returns trigger language plpgsql security definer set search_path = public as $$
begin
  insert into public.profiles (id, email, full_name, role, approved)
  values (new.id, new.email, coalesce(new.raw_user_meta_data->>'full_name',''), 'staff', false)
  on conflict (id) do nothing;
  return new;
end; $$;
drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created after insert on auth.users
  for each row execute function public.handle_new_user();

-- keep updated_at fresh
create or replace function public.touch_updated_at() returns trigger as $$
begin new.updated_at = now(); return new; end; $$ language plpgsql;
drop trigger if exists news_touch on public.news;
create trigger news_touch before update on public.news for each row execute function public.touch_updated_at();
drop trigger if exists articles_touch on public.articles;
create trigger articles_touch before update on public.articles for each row execute function public.touch_updated_at();

-- =====================================================================
-- ROW LEVEL SECURITY
-- =====================================================================
alter table public.news enable row level security;
alter table public.articles enable row level security;
alter table public.documents enable row level security;
alter table public.consultations enable row level security;
alter table public.profiles enable row level security;

-- Public can read published content; approved staff manage it
drop policy if exists "news read" on public.news;
drop policy if exists "news admin" on public.news;
create policy "news read" on public.news for select using (status = 'published');
create policy "news manage" on public.news for all to authenticated
  using (public.is_approved(auth.uid())) with check (public.is_approved(auth.uid()));

drop policy if exists "articles read" on public.articles;
drop policy if exists "articles admin" on public.articles;
create policy "articles read" on public.articles for select using (status = 'published');
create policy "articles manage" on public.articles for all to authenticated
  using (public.is_approved(auth.uid())) with check (public.is_approved(auth.uid()));

drop policy if exists "documents read" on public.documents;
drop policy if exists "documents admin" on public.documents;
create policy "documents read" on public.documents for select using (true);
create policy "documents manage" on public.documents for all to authenticated
  using (public.is_approved(auth.uid())) with check (public.is_approved(auth.uid()));

-- Anyone may submit a consultation; approved staff read/manage
drop policy if exists "consult insert" on public.consultations;
drop policy if exists "consult read" on public.consultations;
drop policy if exists "consult manage" on public.consultations;
drop policy if exists "consult delete" on public.consultations;
create policy "consult insert" on public.consultations for insert to anon, authenticated with check (true);
create policy "consult read" on public.consultations for select to authenticated using (public.is_approved(auth.uid()));
create policy "consult manage" on public.consultations for update to authenticated using (public.is_approved(auth.uid()));
create policy "consult delete" on public.consultations for delete to authenticated using (public.is_admin(auth.uid()));

-- Profiles: a user sees their own; admins see/manage everyone
drop policy if exists "profiles self read" on public.profiles;
drop policy if exists "profiles admin read" on public.profiles;
drop policy if exists "profiles admin update" on public.profiles;
drop policy if exists "profiles admin delete" on public.profiles;
create policy "profiles self read" on public.profiles for select to authenticated
  using (id = auth.uid() or public.is_admin(auth.uid()));
create policy "profiles admin update" on public.profiles for update to authenticated
  using (public.is_admin(auth.uid())) with check (public.is_admin(auth.uid()));
create policy "profiles admin delete" on public.profiles for delete to authenticated
  using (public.is_admin(auth.uid()) and id <> auth.uid());

-- =====================================================================
-- STORAGE bucket for document files
-- =====================================================================
insert into storage.buckets (id, name, public) values ('documents','documents',true)
on conflict (id) do nothing;
drop policy if exists "docs read" on storage.objects;
drop policy if exists "docs write" on storage.objects;
drop policy if exists "docs update" on storage.objects;
drop policy if exists "docs delete" on storage.objects;
create policy "docs read" on storage.objects for select using (bucket_id = 'documents');
create policy "docs write" on storage.objects for insert to authenticated with check (bucket_id = 'documents' and public.is_approved(auth.uid()));
create policy "docs update" on storage.objects for update to authenticated using (bucket_id = 'documents' and public.is_approved(auth.uid()));
create policy "docs delete" on storage.objects for delete to authenticated using (bucket_id = 'documents' and public.is_approved(auth.uid()));

-- =====================================================================
-- SEED CONTENT (optional)
-- =====================================================================
insert into public.news (slug, title, category, excerpt, body, author, published_at) values
('adk-advises-on-2-4b-banking-facility', 'ADK Advocates Advises on Landmark KES 2.4B Banking Facility', 'Firm News',
 'Our Banking & Finance team acted as lead counsel on a syndicated facility agreement for a leading regional lender.',
 '## Overview' || chr(10) || chr(10) || 'Our Banking & Finance practice advised on a complex syndicated facility.',
 'Adan Kulow Maalim', current_date - 12)
on conflict (slug) do nothing;
insert into public.articles (slug, title, category, excerpt, body, author, read_minutes, published_at) values
('data-protection-act-compliance-guide-kenya', 'Understanding the Data Protection Act: A Compliance Guide', 'Corporate & Commercial',
 'A practical walkthrough of registration, consent, and data subject rights for Kenyan businesses.',
 '## Overview' || chr(10) || chr(10) || 'The Data Protection Act imposes real obligations on businesses handling personal data.',
 'Adan Kulow Maalim', 7, current_date - 18)
on conflict (slug) do nothing;
insert into public.documents (title, category, description, file_type, file_size) values
('Client Intake & Engagement Form', 'Firm Forms', 'Standard onboarding form to open a new matter.', 'PDF', '182 KB'),
('Sale Agreement Template (Land)', 'Conveyancing', 'Template agreement for sale and purchase of land.', 'DOCX', '96 KB'),
('Letter of Demand Template', 'Litigation', 'Pre-litigation demand letter for debt recovery.', 'DOCX', '54 KB')
on conflict do nothing;
