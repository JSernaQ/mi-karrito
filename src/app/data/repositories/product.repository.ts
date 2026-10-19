import { Injectable } from '@angular/core';
import { supabase } from '../../core/supabase.client';

@Injectable({ providedIn: 'root' })
export class ProductRepository {
  getProducts(userId: string, query: string) {
    const search = query.trim();

    let builder = supabase
      .from('products')
      .select('*')
      .or(`is_global.eq.true,user_id.eq.${userId}`)
      .order('name', { ascending: true });

    if (search) {
      builder = builder.ilike('name', `%${search}%`);
    }

    return builder;
  }

  createProduct(payload: {
    user_id: string;
    name: string;
    category_slug: string | null;
    barcode: string | null;
    brand: string | null;
    unit: string | null;
    reference_price: number | null;
    description: string | null;
    is_global: boolean;
    is_active: boolean;
  }) {
    return supabase.from('products').insert(payload).select('*').single();
  }

  updateProduct(
    userId: string,
    productId: string,
    payload: {
      name: string;
      category_slug: string | null;
      barcode: string | null;
      brand: string | null;
      unit: string | null;
      reference_price: number | null;
    },
  ) {
    return supabase
      .from('products')
      .update(payload)
      .eq('id', productId)
      .eq('user_id', userId)
      .select('*')
      .single();
  }

  deleteProduct(userId: string, productId: string) {
    return supabase
      .from('products')
      .delete()
      .eq('id', productId)
      .eq('user_id', userId);
  }

  getProductByBarcode(barcode: string, userId: string) {
    return supabase
      .from('products')
      .select('*')
      .or(`is_global.eq.true,user_id.eq.${userId}`)
      .eq('barcode', barcode)
      .maybeSingle();
  }
}
