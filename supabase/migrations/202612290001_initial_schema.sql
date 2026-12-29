-- Kultur profiles, events, and shop catalog.
create extension if not exists pgcrypto;

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  email text unique,
  full_name text not null default '',
  role text not null default 'customer' check (role in ('customer', 'admin')),
  created_at timestamptz not null default now()
);

create or replace function public.create_profile_for_new_user()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  insert into public.profiles (id, email, full_name)
  values (new.id, new.email, coalesce(new.raw_user_meta_data ->> 'full_name', ''))
  on conflict (id) do update set email = excluded.email;
  return new;
end;
$$;

drop trigger if exists on_auth_user_created_profile on auth.users;
create trigger on_auth_user_created_profile
  after insert on auth.users
  for each row execute procedure public.create_profile_for_new_user();

create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (select 1 from public.profiles where id = (select auth.uid()) and role = 'admin');
$$;

create table if not exists public.events (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  date timestamptz not null,
  location text not null,
  description text not null default '',
  image text not null default '/about-cars.jpg',
  status text not null default 'draft' check (status in ('draft', 'published')),
  tickets boolean not null default false,
  created_by uuid references public.profiles(id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.products (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  category text not null default 'T-Shirts',
  price numeric(10,2) not null check (price >= 0),
  stock integer not null default 0 check (stock >= 0),
  available boolean not null default false,
  description text not null default '',
  image text not null default '/about-cars.jpg',
  status text not null default 'draft' check (status in ('draft', 'published')),
  created_by uuid references public.profiles(id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table public.profiles enable row level security;
alter table public.events enable row level security;
alter table public.products enable row level security;

drop policy if exists "profiles_select_own" on public.profiles;
create policy "profiles_select_own" on public.profiles for select to authenticated using (id = (select auth.uid()) or (select public.is_admin()));

drop policy if exists "events_public_read_published" on public.events;
create policy "events_public_read_published" on public.events for select to anon, authenticated using (status = 'published' or (select public.is_admin()));
drop policy if exists "events_admin_insert" on public.events;
create policy "events_admin_insert" on public.events for insert to authenticated with check ((select public.is_admin()));
drop policy if exists "events_admin_update" on public.events;
create policy "events_admin_update" on public.events for update to authenticated using ((select public.is_admin())) with check ((select public.is_admin()));
drop policy if exists "events_admin_delete" on public.events;
create policy "events_admin_delete" on public.events for delete to authenticated using ((select public.is_admin()));

drop policy if exists "products_public_read_published" on public.products;
create policy "products_public_read_published" on public.products for select to anon, authenticated using (status = 'published' or (select public.is_admin()));
drop policy if exists "products_admin_insert" on public.products;
create policy "products_admin_insert" on public.products for insert to authenticated with check ((select public.is_admin()));
drop policy if exists "products_admin_update" on public.products;
create policy "products_admin_update" on public.products for update to authenticated using ((select public.is_admin())) with check ((select public.is_admin()));
drop policy if exists "products_admin_delete" on public.products;
create policy "products_admin_delete" on public.products for delete to authenticated using ((select public.is_admin()));

grant select on public.events, public.products to anon, authenticated;
grant select on public.profiles to authenticated;
grant insert, update, delete on public.events, public.products to authenticated;

insert into public.events (id, title, date, location, description, image, status, tickets)
values
  ('00000000-0000-4000-8000-000000000101', 'Kultur Cars & Coffee', '2027-02-21 09:00:00+02', 'Johannesburg, South Africa', 'A relaxed Sunday morning for considered builds, good coffee, and the people behind them.', '/about-cars.jpg', 'published', false),
  ('00000000-0000-4000-8000-000000000102', 'After Hours: Stance Session', '2027-04-10 18:00:00+02', 'Cape Town, South Africa', 'A night meet celebrating fitment, detail, sound, and the local scene.', '/about-cars.jpg', 'published', true)
on conflict (id) do nothing;

insert into public.products (id, name, category, price, stock, available, description, image, status)
values
  ('00000000-0000-4000-8000-000000000201', 'Kultur Studio Tee', 'T-Shirts', 420, 40, true, 'A heavyweight everyday tee with a clean Kultur mark.', '/about-cars.jpg', 'published'),
  ('00000000-0000-4000-8000-000000000202', 'Kultur Workshop Hoodie', 'Hoodies', 890, 24, true, 'A substantial layer made for early starts and late finishes.', '/about-cars.jpg', 'published'),
  ('00000000-0000-4000-8000-000000000203', 'Kultur Mark Cap', 'Accessories', 350, 32, true, 'A low profile cap with an embroidered tonal mark.', '/about-cars.jpg', 'published')
on conflict (id) do nothing;

-- After creating your account, promote it from the SQL Editor:
-- update public.profiles set role = 'admin' where email = 'you@example.com';
