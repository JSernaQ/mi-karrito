import { Injectable } from '@angular/core';
import { supabase } from '../../core/supabase.client';

interface ShoppingListRow {
  id: string;
  user_id: string;
  name: string;
  shopping_date: string;
  status: 'active' | 'closed' | 'cancelled';
  estimated_total: number | null;
  real_total: number | null;
  created_at: string;
  updated_at: string;
  closed_at: string | null;
}

interface ShoppingListItemRow {
  id: string;
  shopping_list_id: string;
  product_id: string | null;
  manual_product_name: string | null;
  quantity: number;
  unit_price: number;
  subtotal: number;
  status: 'pending' | 'in_cart' | 'purchased' | 'not_available' | 'replaced';
  alternative_product_id: string | null;
  notes: string | null;
  created_at: string;
  updated_at: string;
}

@Injectable({
  providedIn: 'root',
})
export class ShoppingListRepository {
  getListsByUser(userId: string) {
    return supabase
      .from('shopping_lists')
      .select('*')
      .eq('user_id', userId)
      .order('shopping_date', { ascending: false });
  }

  getListById(userId: string, listId: string) {
    return supabase
      .from('shopping_lists')
      .select('*')
      .eq('id', listId)
      .eq('user_id', userId)
      .single<ShoppingListRow>();
  }

  createList(payload: {
    user_id: string;
    name: string;
    shopping_date: string;
    status: 'active' | 'closed' | 'cancelled';
    estimated_total: number | null;
    real_total: number | null;
  }) {
    return supabase.from('shopping_lists').insert(payload).select('*').single();
  }

  updateList(
    userId: string,
    listId: string,
    payload: Partial<{
      name: string;
      shopping_date: string;
      status: 'active' | 'closed' | 'cancelled';
      estimated_total: number | null;
      real_total: number | null;
      closed_at: string | null;
    }>,
  ) {
    return supabase
      .from('shopping_lists')
      .update(payload)
      .eq('id', listId)
      .eq('user_id', userId)
      .select('*')
      .single<ShoppingListRow>();
  }

  deleteList(userId: string, listId: string) {
    return supabase
      .from('shopping_lists')
      .delete()
      .eq('id', listId)
      .eq('user_id', userId);
  }

  getItemsByList(listId: string) {
    return supabase
      .from('shopping_list_items')
      .select('*')
      .eq('shopping_list_id', listId)
      .order('created_at', { ascending: true });
  }

  addManualItem(payload: {
    shopping_list_id: string;
    manual_product_name: string;
    product_id?: string | null;
    quantity: number;
    unit_price: number;
    subtotal: number;
    status: 'pending' | 'in_cart' | 'purchased' | 'not_available' | 'replaced';
  }) {
    return supabase
      .from('shopping_list_items')
      .insert(payload)
      .select('*')
      .single<ShoppingListItemRow>();
  }

  updateItem(
    itemId: string,
    payload: Partial<{
      manual_product_name: string;
      quantity: number;
      unit_price: number;
      subtotal: number;
      status: 'pending' | 'in_cart' | 'purchased' | 'not_available' | 'replaced';
    }>,
  ) {
    return supabase
      .from('shopping_list_items')
      .update(payload)
      .eq('id', itemId)
      .select('*')
      .single<ShoppingListItemRow>();
  }

  deleteItem(itemId: string) {
    return supabase.from('shopping_list_items').delete().eq('id', itemId);
  }
}
