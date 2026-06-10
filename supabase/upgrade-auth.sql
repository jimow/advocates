-- =====================================================================
-- ADDITIVE migration: adds staff profiles, roles, approval + /install.
-- SAFE for existing data — it does NOT drop or recreate any content table
-- and does NOT delete any rows. Run once in Supabase → SQL Editor.
-- =====================================================================

-- 1) Staff profiles (links to Supabase Auth users)
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  email text,
  full_name text,
  role text not null default 'staff' check (role in ('admin','staff')),
  approved boolean not null default false,
  created_at timestamptz default now()
);

-- 2) Helper functions (SECURITY DEFINER avoids RLS recursion)
create or replace function public.is_approved(uid uuid)
returns boolean language sql security definer set search_path = public stable as $$
  select exists (select 1 from public.profiles where id = uid and approved);
$$;

create or replace function public.is_admin(uid uuid)
returns boolean language sql security definer set search_path = public stable as $$
  select exists (select 1 from public.profiles where id = uid and approved and role = 'admin');
$$;

create or replace function public.installation_open()
returns boolean language sql security definer set search_path = public stable as $$
  select not exists (select 1 from public.profiles where role = 'admin' and approved);
$$;
grant execute on function public.installation_open() to anon, authenticated;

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

-- 3) Auto-create a pending profile on signup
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

-- 4) RLS for profiles
alter table public.profiles enable row level security;
drop policy if exists "profiles self read" on public.profiles;
drop policy if exists "profiles admin update" on public.profiles;
drop policy if exists "profiles admin delete" on public.profiles;
create policy "profiles self read" on public.profiles for select to authenticated
  using (id = auth.uid() or public.is_admin(auth.uid()));
create policy "profiles admin update" on public.profiles for update to authenticated
  using (public.is_admin(auth.uid())) with check (public.is_admin(auth.uid()));
create policy "profiles admin delete" on public.profiles for delete to authenticated
  using (public.is_admin(auth.uid()) and id <> auth.uid());

-- 5) Tighten content policies so only APPROVED staff can manage content.
--    (These only change access rules — they do NOT touch your data.)
alter table public.news enable row level security;
alter table public.articles enable row level security;
alter table public.documents enable row level security;
alter table public.consultations enable row level security;

-- drop any earlier management policies (old names included)
drop policy if exists "news admin" on public.news;
drop policy if exists "news manage" on public.news;
drop policy if exists "articles admin" on public.articles;
drop policy if exists "articles manage" on public.articles;
drop policy if exists "documents admin" on public.documents;
drop policy if exists "documents manage" on public.documents;
drop policy if exists "consult read" on public.consultations;
drop policy if exists "consult manage" on public.consultations;
drop policy if exists "consult delete" on public.consultations;

create policy "news manage" on public.news for all to authenticated
  using (public.is_approved(auth.uid())) with check (public.is_approved(auth.uid()));
create policy "articles manage" on public.articles for all to authenticated
  using (public.is_approved(auth.uid())) with check (public.is_approved(auth.uid()));
create policy "documents manage" on public.documents for all to authenticated
  using (public.is_approved(auth.uid())) with check (public.is_approved(auth.uid()));
create policy "consult read" on public.consultations for select to authenticated
  using (public.is_approved(auth.uid()));
create policy "consult manage" on public.consultations for update to authenticated
  using (public.is_approved(auth.uid()));
create policy "consult delete" on public.consultations for delete to authenticated
  using (public.is_admin(auth.uid()));

-- Public read policies (safe to re-assert; ignored if already present)
do $$ begin
  if not exists (select 1 from pg_policies where tablename='news' and policyname='news read') then
    create policy "news read" on public.news for select using (status = 'published');
  end if;
  if not exists (select 1 from pg_policies where tablename='articles' and policyname='articles read') then
    create policy "articles read" on public.articles for select using (status = 'published');
  end if;
  if not exists (select 1 from pg_policies where tablename='documents' and policyname='documents read') then
    create policy "documents read" on public.documents for select using (true);
  end if;
  if not exists (select 1 from pg_policies where tablename='consultations' and policyname='consult insert') then
    create policy "consult insert" on public.consultations for insert to anon, authenticated with check (true);
  end if;
end $$;
