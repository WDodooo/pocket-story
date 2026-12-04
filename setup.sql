-- =====================================================================
-- Pocket Story registration - run ONCE in Supabase > SQL Editor
-- =====================================================================
create extension if not exists pgcrypto;

create table if not exists public.registrations (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  full_name text not null check (char_length(full_name) between 2 and 120),
  whatsapp text not null check (char_length(whatsapp) between 8 and 20),
  instagram text not null check (char_length(instagram) between 1 and 40),
  email text not null check (char_length(email) between 5 and 160 and email ~* '^[^@\s]+@[^@\s]+\.[^@\s]+$'),
  domicile text not null check (char_length(domicile) between 2 and 120),
  rental_destination text not null check (rental_destination in ('domestic','international')),
  -- answers to later questions (domestic / international sections) land here,
  -- so adding questions needs NO database change
  answers jsonb not null default '{}'::jsonb check (pg_column_size(answers) < 20000)
);
create index if not exists registrations_created_idx on public.registrations (created_at desc);

-- who is an admin
create table if not exists public.admins (email text primary key);
alter table public.admins enable row level security;      -- no policies = nobody can read it directly

create or replace function public.is_admin() returns boolean
language sql security definer set search_path = public stable as $$
  select exists (select 1 from public.admins where lower(email) = lower(coalesce(auth.jwt() ->> 'email','')))
$$;
revoke all on function public.is_admin() from public, anon;
grant execute on function public.is_admin() to authenticated;

-- security: public visitors may ONLY insert; only admins may read / delete
alter table public.registrations enable row level security;
revoke all on public.registrations from anon, authenticated;
grant insert on public.registrations to anon;
grant select, delete, update on public.registrations to authenticated;

drop policy if exists "public can register" on public.registrations;
create policy "public can register" on public.registrations for insert to anon with check (true);
drop policy if exists "admin read" on public.registrations;
create policy "admin read" on public.registrations for select to authenticated using (public.is_admin());
drop policy if exists "admin delete" on public.registrations;
create policy "admin delete" on public.registrations for delete to authenticated using (public.is_admin());
drop policy if exists "admin update" on public.registrations;
create policy "admin update" on public.registrations for update to authenticated using (public.is_admin()) with check (public.is_admin());

-- >>> put YOUR admin email here (must match the user you create in Authentication > Users)
insert into public.admins (email) values ('YOUR_ADMIN_EMAIL@example.com') on conflict do nothing;
