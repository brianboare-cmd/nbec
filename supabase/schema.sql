-- NBEC Supabase backend
-- Run this file in Supabase SQL Editor.
-- This replaces the old Express/PostgreSQL application backend.

create extension if not exists pgcrypto;

create table if not exists public.projects (
  id text primary key,
  title text not null,
  description text default '',
  image_url text default '',
  category text default '',
  year text default '',
  client text default '',
  location text default '',
  duration text default '',
  details text default '',
  gallery text[] default '{}',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.people (
  id text primary key,
  person_type text not null check (person_type in ('staff', 'board')),
  name text not null,
  role text default '',
  bio text default '',
  image_url text default '',
  email text default '',
  phone text default '',
  qualifications text default '',
  experience text default '',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.services (
  id text primary key,
  name text not null,
  carousel_image text default '',
  icon_image text default '',
  page_images text[] default '{}',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists projects_set_updated_at on public.projects;
create trigger projects_set_updated_at
before update on public.projects
for each row execute function public.set_updated_at();

drop trigger if exists people_set_updated_at on public.people;
create trigger people_set_updated_at
before update on public.people
for each row execute function public.set_updated_at();

drop trigger if exists services_set_updated_at on public.services;
create trigger services_set_updated_at
before update on public.services
for each row execute function public.set_updated_at();

-- Row Level Security
alter table public.projects enable row level security;
alter table public.people enable row level security;
alter table public.services enable row level security;

drop policy if exists "Public can read projects" on public.projects;
create policy "Public can read projects"
on public.projects for select
using (true);

drop policy if exists "Admin can manage projects" on public.projects;
create policy "Admin can manage projects"
on public.projects for all to authenticated
using ((auth.jwt() ->> 'email') = 'nbecompanyltd@gmail.com')
with check ((auth.jwt() ->> 'email') = 'nbecompanyltd@gmail.com');

drop policy if exists "Public can read people" on public.people;
create policy "Public can read people"
on public.people for select
using (true);

drop policy if exists "Admin can manage people" on public.people;
create policy "Admin can manage people"
on public.people for all to authenticated
using ((auth.jwt() ->> 'email') = 'nbecompanyltd@gmail.com')
with check ((auth.jwt() ->> 'email') = 'nbecompanyltd@gmail.com');

drop policy if exists "Public can read services" on public.services;
create policy "Public can read services"
on public.services for select
using (true);

drop policy if exists "Admin can manage services" on public.services;
create policy "Admin can manage services"
on public.services for all to authenticated
using ((auth.jwt() ->> 'email') = 'nbecompanyltd@gmail.com')
with check ((auth.jwt() ->> 'email') = 'nbecompanyltd@gmail.com');

-- Public image bucket.
insert into storage.buckets (id, name, public)
values ('images', 'images', true)
on conflict (id) do update set public = true;

-- Storage: anyone may view public images; only the NBEC admin may change them.
drop policy if exists "Public can view NBEC images" on storage.objects;
create policy "Public can view NBEC images"
on storage.objects for select
using (bucket_id = 'images');

drop policy if exists "Admin can upload NBEC images" on storage.objects;
create policy "Admin can upload NBEC images"
on storage.objects for insert to authenticated
with check (bucket_id = 'images' and (auth.jwt() ->> 'email') = 'nbecompanyltd@gmail.com');

drop policy if exists "Admin can update NBEC images" on storage.objects;
create policy "Admin can update NBEC images"
on storage.objects for update to authenticated
using (bucket_id = 'images' and (auth.jwt() ->> 'email') = 'nbecompanyltd@gmail.com')
with check (bucket_id = 'images' and (auth.jwt() ->> 'email') = 'nbecompanyltd@gmail.com');

drop policy if exists "Admin can delete NBEC images" on storage.objects;
create policy "Admin can delete NBEC images"
on storage.objects for delete to authenticated
using (bucket_id = 'images' and (auth.jwt() ->> 'email') = 'nbecompanyltd@gmail.com');
