import { Injectable } from '@angular/core';
import { PriceHistory } from '../../domain/entities/price-history.entity';
import { ShoppingList } from '../../domain/entities/shopping-list.entity';
import { AuthService } from './auth.service';
import { HistoryRepository } from '../../data/repositories/history.repository';

@Injectable({ providedIn: 'root' })
export class HistoryService {
  constructor(
    private readonly authService: AuthService,
    private readonly historyRepository: HistoryRepository,
  ) {}

  async getClosedLists(): Promise<ShoppingList[]> {
    const userId = await this.requireUserId();
    const { data, error } = await this.historyRepository.getClosedLists(userId);
    if (error) {
      throw new Error(error.message);
    }

    return (data ?? []).map((row) => ({
      id: row.id,
      userId: row.user_id,
      name: row.name,
      shoppingDate: row.shopping_date,
      status: row.status,
      estimatedTotal: row.estimated_total,
      realTotal: row.real_total,
      createdAt: row.created_at,
      updatedAt: row.updated_at,
      closedAt: row.closed_at,
    }));
  }

  async getPriceHistory(): Promise<PriceHistory[]> {
    const userId = await this.requireUserId();
    const { data, error } = await this.historyRepository.getPriceHistory(userId);
    if (error) {
      throw new Error(error.message);
    }

    return (data ?? []).map((row) => ({
      id: row.id,
      userId: row.user_id,
      productId: row.product_id,
      shoppingListId: row.shopping_list_id,
      shoppingListItemId: row.shopping_list_item_id,
      price: row.price,
      quantity: row.quantity,
      supermarket: row.supermarket ?? 'Supermercado',
      purchaseDate: row.purchase_date,
      createdAt: row.created_at,
    }));
  }

  private async requireUserId(): Promise<string> {
    const { data, error } = await this.authService.getSession();
    if (error) {
      throw new Error(error.message);
    }
    const userId = data.session?.user.id;
    if (!userId) {
      throw new Error('Usuario no autenticado');
    }
    return userId;
  }
}
