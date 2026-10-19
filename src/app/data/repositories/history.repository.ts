import { Injectable } from '@angular/core';
import { supabase } from '../../core/supabase.client';

@Injectable({ providedIn: 'root' })
export class HistoryRepository {
  getClosedLists(userId: string) {
    return supabase
      .from('shopping_lists')
      .select('*')
      .eq('user_id', userId)
      .eq('status', 'closed')
      .order('closed_at', { ascending: false });
  }

  getPriceHistory(userId: string) {
    return supabase
      .from('price_history')
      .select('*')
      .eq('user_id', userId)
      .order('purchase_date', { ascending: false });
  }

  insertPriceHistory(payload: Array<{
    user_id: string;
    product_id: string | null;
    shopping_list_id: string;
    shopping_list_item_id: string;
    price: number;
    quantity: number;
    supermarket: string;
    purchase_date: string;
  }>) {
    return supabase.from('price_history').insert(payload);
  }
}
