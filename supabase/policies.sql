  -- Step 2: run this file after `supabase/schema.sql`.
  -- It enables RLS and creates policies.

  alter table public.shopping_lists enable row level security;
  alter table public.shopping_list_items enable row level security;
  alter table public.products enable row level security;
  alter table public.price_history enable row level security;
  alter table public.sync_queue enable row level security;

  drop policy if exists shopping_lists_select_own on public.shopping_lists;
  create policy shopping_lists_select_own on public.shopping_lists
  for select using (auth.uid() = user_id);

  drop policy if exists shopping_lists_insert_own on public.shopping_lists;
  create policy shopping_lists_insert_own on public.shopping_lists
  for insert with check (auth.uid() = user_id);

  drop policy if exists shopping_lists_update_own on public.shopping_lists;
  create policy shopping_lists_update_own on public.shopping_lists
  for update using (auth.uid() = user_id);

  drop policy if exists shopping_lists_delete_own on public.shopping_lists;
  create policy shopping_lists_delete_own on public.shopping_lists
  for delete using (auth.uid() = user_id);

  drop policy if exists shopping_list_items_select_own on public.shopping_list_items;
  create policy shopping_list_items_select_own on public.shopping_list_items
  for select using (
    exists (
      select 1
      from shopping_lists sl
      where sl.id = shopping_list_id
        and sl.user_id = auth.uid()
    )
  );

  drop policy if exists shopping_list_items_insert_own on public.shopping_list_items;
  create policy shopping_list_items_insert_own on public.shopping_list_items
  for insert with check (
    exists (
      select 1
      from shopping_lists sl
      where sl.id = shopping_list_id
        and sl.user_id = auth.uid()
    )
  );

  drop policy if exists shopping_list_items_update_own on public.shopping_list_items;
  create policy shopping_list_items_update_own on public.shopping_list_items
  for update using (
    exists (
      select 1
      from shopping_lists sl
      where sl.id = shopping_list_id
        and sl.user_id = auth.uid()
    )
  );

  drop policy if exists shopping_list_items_delete_own on public.shopping_list_items;
  create policy shopping_list_items_delete_own on public.shopping_list_items
  for delete using (
    exists (
      select 1
      from shopping_lists sl
      where sl.id = shopping_list_id
        and sl.user_id = auth.uid()
    )
  );

  drop policy if exists products_select_own_or_global on public.products;
  create policy products_select_own_or_global on public.products
  for select using (is_global = true or user_id = auth.uid());

  drop policy if exists products_insert_own on public.products;
  create policy products_insert_own on public.products
  for insert with check (user_id = auth.uid());

  drop policy if exists products_update_own on public.products;
  create policy products_update_own on public.products
  for update using (user_id = auth.uid());

  drop policy if exists products_delete_own on public.products;
  create policy products_delete_own on public.products
  for delete using (user_id = auth.uid());

  drop policy if exists price_history_select_own on public.price_history;
  create policy price_history_select_own on public.price_history
  for select using (user_id = auth.uid());

  drop policy if exists price_history_insert_own on public.price_history;
  create policy price_history_insert_own on public.price_history
  for insert with check (user_id = auth.uid());

  drop policy if exists sync_queue_select_own on public.sync_queue;
  create policy sync_queue_select_own on public.sync_queue
  for select using (user_id = auth.uid());

  drop policy if exists sync_queue_insert_own on public.sync_queue;
  create policy sync_queue_insert_own on public.sync_queue
  for insert with check (user_id = auth.uid());

  drop policy if exists sync_queue_update_own on public.sync_queue;
  create policy sync_queue_update_own on public.sync_queue
  for update using (user_id = auth.uid());

  drop policy if exists sync_queue_delete_own on public.sync_queue;
  create policy sync_queue_delete_own on public.sync_queue
  for delete using (user_id = auth.uid());
