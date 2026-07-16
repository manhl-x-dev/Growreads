-- GrowReads — Phase 1 schema (blog + content CMS foundation)
-- Apply via Supabase SQL editor or `supabase db push`.

-- ---------------------------------------------------------------------------
-- Categories
-- ---------------------------------------------------------------------------
create table if not exists public.categories (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  name text not null,
  description text,
  created_at timestamptz not null default now()
);

-- ---------------------------------------------------------------------------
-- Articles
-- ---------------------------------------------------------------------------
create table if not exists public.articles (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  title text not null,
  excerpt text,
  body text not null default '',
  seo_title text,
  seo_description text,
  category_id uuid references public.categories(id) on delete set null,
  cover_image text,
  status text not null default 'draft' check (status in ('draft', 'published')),
  published_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists articles_status_published_at_idx
  on public.articles (status, published_at desc);
create index if not exists articles_category_id_idx
  on public.articles (category_id);

-- Keep published_at in sync when status flips to published.
create or replace function public.set_published_at()
returns trigger as $$
begin
  if new.status = 'published' and old.status <> 'published' then
    new.published_at = coalesce(new.published_at, now());
  end if;
  new.updated_at = now();
  return new;
end;
$$ language plpgsql;

drop trigger if exists articles_set_published_at on public.articles;
create trigger articles_set_published_at
  before update or insert on public.articles
  for each row execute function public.set_published_at();

-- ---------------------------------------------------------------------------
-- Row Level Security
-- ---------------------------------------------------------------------------
alter table public.categories enable row level security;
alter table public.articles enable row level security;

-- Public read of published content.
create policy "public read published articles"
  on public.articles for select
  using (status = 'published');

create policy "public read categories"
  on public.categories for select
  using (true);

-- Admin writes (gated by ADMIN_TOKEN checked in app layer, not RLS).
-- Service role bypasses RLS entirely, so these policies only matter for anon/auth users.
-- We deny anon/auth writes; all writes go through the service-role server client.
create policy "no anon writes articles"
  on public.articles for all
  using (false) with check (false);

create policy "no anon writes categories"
  on public.categories for all
  using (false) with check (false);
