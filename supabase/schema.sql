create extension if not exists pgcrypto;

create table if not exists public.products (
  id text primary key,
  name text not null,
  origin text,
  taste text,
  category text,
  brand text,
  short_description text,
  long_description text,
  price text not null,
  image text,
  created_at timestamptz not null default now()
);

alter table public.products add column if not exists category text;
alter table public.products add column if not exists brand text;
alter table public.products add column if not exists origin text;
alter table public.products add column if not exists taste text;
alter table public.products add column if not exists short_description text;
alter table public.products add column if not exists long_description text;

alter table public.products enable row level security;

create policy "Public read products"
on public.products
for select
to anon, authenticated
using (true);

create policy "Public insert products"
on public.products
for insert
to anon, authenticated
with check (true);

create policy "Public update products"
on public.products
for update
to anon, authenticated
using (true)
with check (true);

create policy "Public delete products"
on public.products
for delete
to anon, authenticated
using (true);

create table if not exists public.site_users (
  id uuid primary key default gen_random_uuid(),
  username text unique not null,
  password_hash text not null,
  created_at timestamptz not null default now()
);

alter table public.site_users enable row level security;

create policy "Public read site users"
on public.site_users
for select
to anon, authenticated
using (true);

create policy "Public insert site users"
on public.site_users
for insert
to anon, authenticated
with check (true);
