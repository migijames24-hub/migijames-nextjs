-- ════════════════════════════════════════════════════════════
-- MigiJames Review Intelligence System (MRIS) v2.0 Schema
-- Run this in Supabase SQL Editor
-- ════════════════════════════════════════════════════════════

-- ── Table: reviews ────────────────────────────────────────────────────
create table if not exists reviews (
  id                        uuid primary key default uuid_generate_v4(),
  title                     text not null,
  content                   text not null,
  rating                    integer not null check (rating >= 1 and rating <= 5) default 5,
  client_name               text not null,
  client_zodiac             text, -- zodiac_sign enum as text for convenience/freeform
  client_element            text, -- zodiac_element enum as text for convenience/freeform
  primary_category          text not null, -- main category slug (e.g. luck, career, love, spiritual, product, service, special)
  sub_category              text not null, -- subcategory slug (e.g. luck, lottery, business, love, beautiful, etc.)
  tags                      text[] default '{}',
  emotion                   text, -- Emotion detected (e.g. Surprise, Joy, Gratitude)
  intent                    text, -- Market intent (e.g. Wealth, Love, Career, Spiritual)
  recommended_product_id    uuid references products(id) on delete set null,
  recommended_sale_page     text, -- target landing page path or name
  recommended_ads_campaign  text, -- Meta Ads campaign name suggestion
  seo_score                 integer check (seo_score >= 0 and seo_score <= 100),
  created_at                timestamptz default now(),
  updated_at                timestamptz default now()
);

-- ── Table: review_media ───────────────────────────────────────────────
create table if not exists review_media (
  id          uuid primary key default uuid_generate_v4(),
  review_id   uuid references reviews(id) on delete cascade not null,
  url         text not null,
  media_type  text not null check (media_type in ('image', 'video')) default 'image',
  sort_order  integer default 0,
  created_at  timestamptz default now()
);

-- ── Table: review_products ────────────────────────────────────────────
create table if not exists review_products (
  review_id   uuid references reviews(id) on delete cascade not null,
  product_id  uuid references products(id) on delete cascade not null,
  primary key (review_id, product_id)
);

-- ── Table: review_clicks ──────────────────────────────────────────────
create table if not exists review_clicks (
  id                uuid primary key default uuid_generate_v4(),
  review_id         uuid references reviews(id) on delete set null,
  target_type       text not null, -- e.g. 'product', 'sale_page', 'line', 'messenger', 'checkout'
  target_id         text, -- target link or identifier
  revenue_generated numeric(12,2) default 0,
  pixel_event_sent  boolean default false,
  created_at        timestamptz default now()
);

-- ── Row Level Security (RLS) ──────────────────────────────────────────
alter table reviews         enable row level security;
alter table review_media    enable row level security;
alter table review_products enable row level security;
alter table review_clicks   enable row level security;

-- Public read policies
create policy "reviews_public_read" on reviews
  for select using (true);

create policy "review_media_public_read" on review_media
  for select using (true);

create policy "review_products_public_read" on review_products
  for select using (true);

create policy "review_clicks_public_read" on review_clicks
  for select using (true);

-- Admin full access policies (service_role bypasses RLS naturally, 
-- but let's define policies for safe operations)
create policy "reviews_admin_all" on reviews
  for all using (true) with check (true);

create policy "review_media_admin_all" on review_media
  for all using (true) with check (true);

create policy "review_products_admin_all" on review_products
  for all using (true) with check (true);

create policy "review_clicks_admin_all" on review_clicks
  for all using (true) with check (true);

-- ── Indexes for Performance ───────────────────────────────────────────
create index if not exists idx_reviews_primary_cat on reviews(primary_category);
create index if not exists idx_reviews_sub_cat     on reviews(sub_category);
create index if not exists idx_reviews_created     on reviews(created_at desc);
create index if not exists idx_review_media_order  on review_media(review_id, sort_order);
create index if not exists idx_review_clicks_time  on review_clicks(created_at desc);

-- ── Auto-update updated_at trigger ────────────────────────────────────
create trigger reviews_updated_at
  before update on reviews
  for each row execute function update_updated_at();

-- ── Seed Data (Test review matched to the Hero Product) ───────────────
-- Run this if you want some starting data
-- Note: Make sure products has the hero product first!
do $$
declare
  v_prod_id uuid;
  v_rev_id uuid;
begin
  select id into v_prod_id from products where slug = 'heart-infinity-wealth-design' limit 1;
  if v_prod_id is not null then
    insert into reviews (
      title, content, rating, client_name, client_zodiac, client_element,
      primary_category, sub_category, tags, emotion, intent, 
      recommended_product_id, recommended_sale_page, recommended_ads_campaign, seo_score
    ) values (
      'ยังไม่ทันได้รับแหวน แต่ได้เงินหลักแสนทันที!',
      'ประทับใจแบรนด์ MigiJames มากค่ะ วิเคราะห์พื้นดวงดวงดาวได้แม่นยำมาก ตั้งแต่กดยืนยันสั่งดีไซน์แหวน Heart Infinity และอยู่ในคิวรังสรรค์ ยังไม่ทันได้รับแหวนจริง ก็มีงานโปรเจกต์ใหญ่มูลค่าหลักแสนติดต่อเข้ามาเลยค่ะ ขนลุกมากๆ พลังงานของแบรนด์นี้สูงมากจริงๆ ค่ะ',
      5,
      'คุณภัทรพร น.',
      'scorpio',
      'water',
      'luck',
      'luck-before-receiving',
      array['โชคลาภ', 'ได้เงินแสน', 'ความสำเร็จ', 'แหวนมงคล'],
      'Surprise',
      'Wealth',
      v_prod_id,
      '/collections/heart',
      'Wealth Campaign',
      98
    ) returning id into v_rev_id;

    insert into review_products (review_id, product_id) values (v_rev_id, v_prod_id);

    insert into review_media (review_id, url, media_type, sort_order) values (
      v_rev_id,
      'https://pub-fae49604d26e40938dfd53694787a2fd.r2.dev/products/1777991466-heart-infinity-wealth-design.jpg',
      'image',
      0
    );
  end if;
end $$;
