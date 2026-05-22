-- ════════════════════════════════════════════════════════════
-- MigiJames Database Schema
-- Run this in Supabase SQL Editor
-- ════════════════════════════════════════════════════════════

-- ── Extensions ───────────────────────────────────────────────────────
create extension if not exists "uuid-ossp";

-- ── Enums ─────────────────────────────────────────────────────────────
create type zodiac_sign as enum (
  'aries','taurus','gemini','cancer','leo','virgo',
  'libra','scorpio','sagittarius','capricorn','aquarius','pisces'
);
create type zodiac_element as enum ('fire','earth','air','water');
create type energy_goal    as enum ('wealth','love','health','power','protection');
create type client_tier    as enum ('regular','vip','vvip');
create type product_status as enum ('active','draft','sold_out');
create type consult_status as enum ('inquiry','in-progress','delivered','cancelled');
create type collection_slug as enum (
  'touch','me','heart','open-your-soul','connect-your-wise'
);

-- ── Table: contacts ───────────────────────────────────────────────────
create table contacts (
  id          uuid primary key default uuid_generate_v4(),
  name        text not null,
  email       text not null,
  phone       text not null,
  message     text,
  goal        energy_goal,
  birthdate   date,
  source      text default 'website',
  status      text default 'new',
  created_at  timestamptz default now()
);

-- ── Table: astro_matches ──────────────────────────────────────────────
create table astro_matches (
  id               uuid primary key default uuid_generate_v4(),
  birthdate        date not null,
  zodiac_sign      zodiac_sign not null,
  element          zodiac_element not null,
  goal             energy_goal not null,
  recommended_gems text[] not null,
  energy_message   text not null,
  name             text,
  phone            text,
  created_at       timestamptz default now()
);

-- ── Table: clients (CRM) ──────────────────────────────────────────────
create table clients (
  id              uuid primary key default uuid_generate_v4(),
  full_name       text not null,
  email           text unique,
  phone           text,
  line_user_id    text,
  birthdate       date,
  zodiac_sign     zodiac_sign,
  element         zodiac_element,
  lucky_gems      text[] default '{}',
  tier            client_tier default 'regular',
  total_spent     numeric(12,2) default 0,
  notes           text default '',
  last_contact_at timestamptz,
  created_at      timestamptz default now(),
  updated_at      timestamptz default now()
);

-- ── Table: consultations ──────────────────────────────────────────────
create table consultations (
  id           uuid primary key default uuid_generate_v4(),
  client_id    uuid references clients(id) on delete cascade,
  type         text default 'in-person',
  summary      text not null,
  products     text[] default '{}',
  amount       numeric(12,2) default 0,
  status       consult_status default 'inquiry',
  created_at   timestamptz default now(),
  delivered_at timestamptz
);

-- ── Table: products ───────────────────────────────────────────────────
create table products (
  id               uuid primary key default uuid_generate_v4(),
  collection_slug  collection_slug not null,
  name             text not null,
  name_th          text not null,
  slug             text unique not null,
  description      text,
  energy_story     text,
  price            numeric(12,2) not null,
  original_price   numeric(12,2),
  materials        text[] default '{}',
  suitable_signs   zodiac_sign[] default '{}',
  suitable_goals   energy_goal[] default '{}',
  is_limited       boolean default false,
  is_featured      boolean default false,
  status           product_status default 'active',
  created_at       timestamptz default now()
);

-- ── Table: product_images ─────────────────────────────────────────────
create table product_images (
  id          uuid primary key default uuid_generate_v4(),
  product_id  uuid references products(id) on delete cascade,
  url         text not null,
  alt         text,
  is_main     boolean default false,
  sort_order  int default 0
);

-- ── Seed: Hero Product ────────────────────────────────────────────────
insert into products (
  collection_slug, name, name_th, slug, description, energy_story,
  price, original_price, suitable_goals, is_featured, is_limited
) values (
  'heart',
  'Heart Infinity Wealth Design Abundance',
  'หัวใจแห่งความมั่งคั่งไม่สิ้นสุด',
  'heart-infinity-wealth-design',
  'ออกแบบความมั่งคั่ง ฉบับการออกแบบพลังงานง่ายๆ แต่แฝงด้วยพลังงานที่คาดไม่ถึง',
  'ผ่านประสบการณ์กว่าหลายพันเรื่องราว ที่พร้อมแบ่งปันพลังงานดีๆ ในวันนี้',
  38900, 42900,
  array['wealth','love']::energy_goal[],
  true, true
);

-- ── Row Level Security ────────────────────────────────────────────────
alter table contacts       enable row level security;
alter table astro_matches  enable row level security;
alter table clients        enable row level security;
alter table consultations  enable row level security;
alter table products       enable row level security;
alter table product_images enable row level security;

-- Public can read products
create policy "products_public_read" on products
  for select using (status = 'active');

create policy "product_images_public_read" on product_images
  for select using (true);

-- Public can insert contacts + astro_matches
create policy "contacts_insert" on contacts
  for insert with check (true);

create policy "astro_matches_insert" on astro_matches
  for insert with check (true);

-- Admin only for clients + consultations (service role bypasses RLS)
create policy "clients_admin_all" on clients
  for all using (auth.role() = 'service_role');

create policy "consultations_admin_all" on consultations
  for all using (auth.role() = 'service_role');

-- ── Indexes ───────────────────────────────────────────────────────────
create index idx_contacts_created   on contacts(created_at desc);
create index idx_clients_tier       on clients(tier);
create index idx_clients_phone      on clients(phone);
create index idx_products_collection on products(collection_slug);
create index idx_consultations_client on consultations(client_id);

-- ── Auto-update updated_at ────────────────────────────────────────────
create or replace function update_updated_at()
returns trigger as $$
begin
  new.updated_at = now();
  return new;
end;
$$ language plpgsql;

create trigger clients_updated_at
  before update on clients
  for each row execute function update_updated_at();
