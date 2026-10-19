-- Step 1: run this file first.
-- It creates tables and indexes only.
-- After this, run `supabase/policies.sql`.

create extension if not exists "pgcrypto";

create table if not exists public.shopping_lists (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  name text not null,
  shopping_date date not null,
  status text not null default 'active' check (status in ('active', 'closed', 'cancelled')),
  estimated_total numeric(12,2),
  real_total numeric(12,2),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  closed_at timestamptz
);

create table if not exists public.shopping_list_items (
  id uuid primary key default gen_random_uuid(),
  shopping_list_id uuid not null references public.shopping_lists(id) on delete cascade,
  product_id uuid,
  manual_product_name text,
  quantity numeric(12,2) not null check (quantity > 0),
  unit_price numeric(12,2) not null check (unit_price >= 0),
  subtotal numeric(12,2) not null check (subtotal >= 0),
  status text not null default 'pending' check (status in ('pending', 'in_cart', 'purchased', 'not_available', 'replaced')),
  alternative_product_id uuid,
  notes text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.products (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users(id) on delete cascade,
  category_slug text,
  barcode text,
  name text not null,
  brand text,
  unit text,
  reference_price numeric(12,2) check (reference_price >= 0),
  description text,
  is_global boolean not null default false,
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.price_history (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  product_id uuid,
  shopping_list_id uuid not null references public.shopping_lists(id) on delete cascade,
  shopping_list_item_id uuid not null references public.shopping_list_items(id) on delete cascade,
  price numeric(12,2) not null check (price >= 0),
  quantity numeric(12,2) not null check (quantity > 0),
  supermarket text not null default 'Supermercado',
  purchase_date date not null,
  created_at timestamptz not null default now()
);

create table if not exists public.sync_queue (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users(id) on delete cascade,
  entity_name text not null,
  entity_id text not null,
  operation_type text not null check (operation_type in ('create', 'update', 'delete')),
  payload jsonb not null,
  status text not null default 'pending' check (status in ('pending', 'syncing', 'error')),
  retry_count integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists idx_shopping_lists_user_id on public.shopping_lists(user_id);
create index if not exists idx_shopping_list_items_list_id on public.shopping_list_items(shopping_list_id);
create index if not exists idx_products_user_id on public.products(user_id);
create index if not exists idx_price_history_user_id on public.price_history(user_id);
create index if not exists idx_sync_queue_user_id on public.sync_queue(user_id);
