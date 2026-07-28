-- ════════════════════════════════════════════════════════════
-- MigiJames AI Review Card Database Schema v2.0
-- Run this in your Supabase SQL Editor
-- ════════════════════════════════════════════════════════════

-- ── Drop tables if they exist to avoid conflict (In case of clean install)
-- NOTE: If you want to recreate all tables cleanly, uncomment the 4 lines below:
-- drop table if exists review_clicks cascade;
-- drop table if exists review_products cascade;
-- drop table if exists review_media cascade;
-- drop table if exists reviews cascade;

-- ── Table: reviews ────────────────────────────────────────────────────
create table if not exists reviews (
  id                     uuid primary key default uuid_generate_v4(),
  title                  text not null, -- ข้อความหัวข้อแบบกรอกเอง
  content                text not null, -- เนื้อหารีวิวต้นฉบับ
  rating                 int not null default 5,
  client_name            text not null,
  client_zodiac          text,
  client_element         text,
  primary_category       text not null,
  sub_category           text not null,
  tags                   text[] default '{}',
  emotion                text,
  intent                 text,
  recommended_product_id uuid references products(id) on delete set null,
  recommended_sale_page  text,
  recommended_ads_campaign text,
  seo_score              int default 90,

  -- AI Generated & Advanced Extraction Fields
  ai_headline            text, -- พาดหัวสรุปสั้นหรูหราที่ AI สร้างขึ้น
  ai_summary             text, -- บทสรุปย่อไม่เกิน 70 คำ
  key_results            text[] default '{}', -- ป้ายคีย์ความสำเร็จ เช่น ["✓ ขายที่ดินสำเร็จ", "✓ กำไร 200,000 บาท"]
  original_screenshot_url text, -- รูปหลักฐานหลัก (แชท Messenger/LINE)
  ai_extraction          jsonb default '{}'::jsonb, -- เก็บ money_amount, timeline, location, business_type, product_mention, prayer_mention, result_type

  -- UI & Workflow Control
  status                 text default 'draft', -- draft, published
  is_featured            boolean default false,
  is_verified            boolean default true,

  -- SEO & Rich Schemas
  seo_title              text,
  seo_description        text,
  slug                   text unique, -- slug URL สำหรับหน้ารายละเอียดรีวิว
  json_ld                jsonb default '{}'::jsonb, -- Rich Schema (Product + Review)
  faq_schema             jsonb default '[]'::jsonb, -- FAQ schema

  created_at             timestamptz default now(),
  updated_at             timestamptz default now()
);

-- ── Migration Helper: Upgrade older table columns if reviews table already existed ──
alter table reviews add column if not exists recommended_sale_page text;
alter table reviews add column if not exists recommended_ads_campaign text;
alter table reviews add column if not exists seo_score int default 90;
alter table reviews add column if not exists ai_headline text;
alter table reviews add column if not exists ai_summary text;
alter table reviews add column if not exists key_results text[] default '{}';
alter table reviews add column if not exists original_screenshot_url text;
alter table reviews add column if not exists ai_extraction jsonb default '{}'::jsonb;
alter table reviews add column if not exists status text default 'draft';
alter table reviews add column if not exists is_featured boolean default false;
alter table reviews add column if not exists is_verified boolean default true;
alter table reviews add column if not exists seo_title text;
alter table reviews add column if not exists seo_description text;
alter table reviews add column if not exists slug text;
alter table reviews add column if not exists json_ld jsonb default '{}'::jsonb;
alter table reviews add column if not exists faq_schema jsonb default '[]'::jsonb;

-- Safely add unique constraint on slug if not exists (using index to avoid crash)
do $$
begin
  if not exists (
    select 1 from pg_constraint where conname = 'reviews_slug_key'
  ) then
    alter table reviews add constraint reviews_slug_key unique (slug);
  end if;
exception
  when others then null;
end $$;

-- ── Table: review_media ───────────────────────────────────────────────
create table if not exists review_media (
  id          uuid primary key default uuid_generate_v4(),
  review_id   uuid references reviews(id) on delete cascade,
  url         text not null,
  media_type  text default 'image', -- image, video
  sort_order  int default 0,
  created_at  timestamptz default now()
);

-- ── Table: review_products (Join Table for Many-to-Many) ──────────────
create table if not exists review_products (
  review_id  uuid references reviews(id) on delete cascade,
  product_id uuid references products(id) on delete cascade,
  primary key (review_id, product_id)
);

-- ── Table: review_clicks (Analytics & Meta CAPI Event Storage) ────────
create table if not exists review_clicks (
  id                uuid primary key default uuid_generate_v4(),
  review_id         uuid references reviews(id) on delete set null,
  target_type       text not null, -- product, sale_page, line, messenger, checkout
  target_id         text not null, -- target url or product id
  revenue_generated numeric(12,2) default 0,
  pixel_event_sent  boolean default false,
  created_at        timestamptz default now()
);

-- ── Enable Row Level Security (RLS) ──────────────────────────────────
alter table reviews         enable row level security;
alter table review_media     enable row level security;
alter table review_products  enable row level security;
alter table review_clicks    enable row level security;

-- ── Policies: reviews ────────────────────────────────────────────────
drop policy if exists "reviews_public_select" on reviews;
create policy "reviews_public_select" on reviews
  for select using (status = 'published');

drop policy if exists "reviews_admin_all" on reviews;
create policy "reviews_admin_all" on reviews
  for all using (true) with check (true); 
  -- หมายเหตุ: แอดมินจัดการผ่าน Service Role หรือสิทธิ์ที่ผ่าน Admin SDK โดยตรง

-- ── Policies: review_media ───────────────────────────────────────────
drop policy if exists "review_media_public_select" on review_media;
create policy "review_media_public_select" on review_media
  for select using (true);

drop policy if exists "review_media_admin_all" on review_media;
create policy "review_media_admin_all" on review_media
  for all using (true) with check (true);

-- ── Policies: review_products ────────────────────────────────────────
drop policy if exists "review_products_public_select" on review_products;
create policy "review_products_public_select" on review_products
  for select using (true);

drop policy if exists "review_products_admin_all" on review_products;
create policy "review_products_admin_all" on review_products
  for all using (true) with check (true);

-- ── Policies: review_clicks ──────────────────────────────────────────
drop policy if exists "review_clicks_public_insert" on review_clicks;
create policy "review_clicks_public_insert" on review_clicks
  for insert with check (true);

drop policy if exists "review_clicks_public_select" on review_clicks;
create policy "review_clicks_public_select" on review_clicks
  for select using (true);

drop policy if exists "review_clicks_admin_all" on review_clicks;
create policy "review_clicks_admin_all" on review_clicks
  for all using (true) with check (true);

-- ── Indexes for Optimized Queries & SEO Performance ───────────────────
create index if not exists idx_reviews_status      on reviews(status);
create index if not exists idx_reviews_slug        on reviews(slug);
create index if not exists idx_reviews_category    on reviews(primary_category);
create index if not exists idx_reviews_subcategory on reviews(sub_category);
create index if not exists idx_reviews_featured    on reviews(is_featured);
create index if not exists idx_reviews_created_at  on reviews(created_at desc);
create index if not exists idx_review_media_rev    on review_media(review_id);
create index if not exists idx_review_clicks_rev   on review_clicks(review_id);

-- ── Auto-update updated_at Trigger ────────────────────────────────────
create or replace function update_reviews_updated_at()
returns trigger as $$
begin
  new.updated_at = now();
  return new;
end;
$$ language plpgsql;

create trigger reviews_updated_at
  before update on reviews
  for each row execute function update_reviews_updated_at();