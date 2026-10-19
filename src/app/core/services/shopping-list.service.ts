import { Injectable } from '@angular/core';
import { ShoppingListItem, ShoppingListItemStatus } from '../../domain/entities/shopping-list-item.entity';
import { ShoppingList, ShoppingListStatus } from '../../domain/entities/shopping-list.entity';
import { ShoppingListRepository } from '../../data/repositories/shopping-list.repository';
import { AuthService } from './auth.service';
import { HistoryRepository } from '../../data/repositories/history.repository';
import { SyncQueueService } from './sync-queue.service';

@Injectable({
  providedIn: 'root',
})
export class ShoppingListService {
  constructor(
    private readonly shoppingListRepository: ShoppingListRepository,
    private readonly authService: AuthService,
    private readonly historyRepository: HistoryRepository,
    private readonly syncQueueService: SyncQueueService,
  ) {}

  async getLists(): Promise<ShoppingList[]> {
    const userId = await this.requireUserId();
    const { data, error } = await this.shoppingListRepository.getListsByUser(userId);

    if (error) {
      throw new Error(error.message);
    }

    if (!data) {
      throw new Error('No se pudo crear el item');
    }

    if (!data) {
      throw new Error('No se pudo actualizar la lista');
    }

    if (!data) {
      throw new Error('No se pudo actualizar la lista');
    }

    return (data ?? []).map((row) => this.mapListRowToEntity(row));
  }

  async getListById(listId: string): Promise<ShoppingList> {
    const userId = await this.requireUserId();
    const { data, error } = await this.shoppingListRepository.getListById(userId, listId);

    if (error) {
      throw new Error(error.message);
    }

    if (!data) {
      throw new Error('No se pudo actualizar el item');
    }

    if (!data) {
      throw new Error('No se pudo cerrar la lista');
    }

    if (!data) {
      throw new Error('No se pudo crear el item');
    }

    return this.mapListRowToEntity(data);
  }

  async createList(input: {
    name: string;
    shoppingDate: string;
  }): Promise<ShoppingList> {
    const userId = await this.requireUserId();

    let data;
    let error;
    try {
      ({ data, error } = await this.shoppingListRepository.createList({
        user_id: userId,
        name: input.name.trim(),
        shopping_date: input.shoppingDate,
        status: 'active',
        estimated_total: null,
        real_total: null,
      }));
    } catch (remoteError) {
      await this.syncQueueService.enqueue({
        entityName: 'shopping_lists',
        entityId: `local-${Date.now()}`,
        operationType: 'create',
        payload: input,
      });
      throw remoteError;
    }

    if (error) {
      throw new Error(error.message);
    }

    if (!data) {
      throw new Error('No se pudo crear el item');
    }

    if (!data) {
      throw new Error('No se pudo actualizar el item');
    }

    return this.mapListRowToEntity(data);
  }

  async updateList(
    listId: string,
    input: {
      name: string;
      shoppingDate: string;
    },
  ): Promise<ShoppingList> {
    const userId = await this.requireUserId();

    let data;
    let error;
    try {
      ({ data, error } = await this.shoppingListRepository.updateList(userId, listId, {
        name: input.name.trim(),
        shopping_date: input.shoppingDate,
      }));
    } catch (remoteError) {
      await this.syncQueueService.enqueue({
        entityName: 'shopping_lists',
        entityId: listId,
        operationType: 'update',
        payload: input,
      });
      throw remoteError;
    }

    if (error) {
      throw new Error(error.message);
    }

    if (!data) {
      throw new Error('No se pudo actualizar el item');
    }

    return this.mapListRowToEntity(data);
  }

  async closeList(listId: string): Promise<ShoppingList> {
    const userId = await this.requireUserId();
    const items = await this.getItemsByList(listId);

    if (!items.length) {
      throw new Error('No se puede cerrar una lista vacia');
    }

    const realTotal = items
      .filter((item) => item.status === 'purchased' || item.status === 'in_cart')
      .reduce((total, item) => total + item.subtotal, 0);

    const { data, error } = await this.shoppingListRepository.updateList(userId, listId, {
      status: 'closed',
      real_total: realTotal,
      closed_at: new Date().toISOString(),
    });

    if (error) {
      throw new Error(error.message);
    }

    const purchaseDate = data.shopping_date;
    const purchasedItems = items.filter(
      (item) => item.status === 'purchased' || item.status === 'in_cart',
    );
    if (purchasedItems.length) {
      const { error: historyError } = await this.historyRepository.insertPriceHistory(
        purchasedItems.map((item) => ({
          user_id: userId,
          product_id: item.productId,
          shopping_list_id: listId,
          shopping_list_item_id: item.id,
          price: item.unitPrice,
          quantity: item.quantity,
          supermarket: 'Supermercado',
          purchase_date: purchaseDate,
        })),
      );

      if (historyError) {
        await this.syncQueueService.enqueue({
          entityName: 'price_history',
          entityId: listId,
          operationType: 'create',
          payload: purchasedItems,
        });
      }
    }

    return this.mapListRowToEntity(data);
  }

  async deleteList(listId: string): Promise<void> {
    const userId = await this.requireUserId();
    let error;
    try {
      ({ error } = await this.shoppingListRepository.deleteList(userId, listId));
    } catch (remoteError) {
      await this.syncQueueService.enqueue({
        entityName: 'shopping_lists',
        entityId: listId,
        operationType: 'delete',
        payload: { listId },
      });
      throw remoteError;
    }

    if (error) {
      throw new Error(error.message);
    }
  }

  async getItemsByList(listId: string): Promise<ShoppingListItem[]> {
    const { data, error } = await this.shoppingListRepository.getItemsByList(listId);

    if (error) {
      throw new Error(error.message);
    }

    return (data ?? []).map((row) => this.mapListItemRowToEntity(row));
  }

  async addManualItem(
    listId: string,
    input: {
      name: string;
      quantity: number;
      unitPrice: number;
    },
  ): Promise<ShoppingListItem> {
    const subtotal = input.quantity * input.unitPrice;

    let data;
    let error;
    try {
      ({ data, error } = await this.shoppingListRepository.addManualItem({
        shopping_list_id: listId,
        manual_product_name: input.name.trim(),
        quantity: input.quantity,
        unit_price: input.unitPrice,
        subtotal,
        status: 'pending',
      }));
    } catch (remoteError) {
      await this.syncQueueService.enqueue({
        entityName: 'shopping_list_items',
        entityId: `local-${Date.now()}`,
        operationType: 'create',
        payload: { listId, ...input },
      });
      throw remoteError;
    }

    if (error) {
      throw new Error(error.message);
    }

    if (!data) {
      throw new Error('No se pudo crear el item');
    }

    return this.mapListItemRowToEntity(data);
  }

  async addProductItem(
    listId: string,
    input: {
      productId: string;
      productName: string;
      quantity: number;
      unitPrice: number;
    },
  ): Promise<ShoppingListItem> {
    const subtotal = input.quantity * input.unitPrice;

    let data;
    let error;
    try {
      ({ data, error } = await this.shoppingListRepository.addManualItem({
        shopping_list_id: listId,
        product_id: input.productId,
        manual_product_name: input.productName,
        quantity: input.quantity,
        unit_price: input.unitPrice,
        subtotal,
        status: 'pending',
      }));
    } catch (remoteError) {
      await this.syncQueueService.enqueue({
        entityName: 'shopping_list_items',
        entityId: `local-${Date.now()}`,
        operationType: 'create',
        payload: { listId, ...input },
      });
      throw remoteError;
    }

    if (error) {
      throw new Error(error.message);
    }

    if (!data) {
      throw new Error('No se pudo crear el item de producto');
    }

    return this.mapListItemRowToEntity(data);
  }

  async updateItem(
    itemId: string,
    input: {
      name: string;
      quantity: number;
      unitPrice: number;
      status: ShoppingListItemStatus;
    },
  ): Promise<ShoppingListItem> {
    const subtotal = input.quantity * input.unitPrice;

    let data;
    let error;
    try {
      ({ data, error } = await this.shoppingListRepository.updateItem(itemId, {
        manual_product_name: input.name.trim(),
        quantity: input.quantity,
        unit_price: input.unitPrice,
        subtotal,
        status: input.status,
      }));
    } catch (remoteError) {
      await this.syncQueueService.enqueue({
        entityName: 'shopping_list_items',
        entityId: itemId,
        operationType: 'update',
        payload: input,
      });
      throw remoteError;
    }

    if (error) {
      throw new Error(error.message);
    }

    if (!data) {
      throw new Error('No se pudo actualizar el item');
    }

    return this.mapListItemRowToEntity(data);
  }

  async deleteItem(itemId: string): Promise<void> {
    let error;
    try {
      ({ error } = await this.shoppingListRepository.deleteItem(itemId));
    } catch (remoteError) {
      await this.syncQueueService.enqueue({
        entityName: 'shopping_list_items',
        entityId: itemId,
        operationType: 'delete',
        payload: { itemId },
      });
      throw remoteError;
    }

    if (error) {
      throw new Error(error.message);
    }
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

  private mapListRowToEntity(row: {
    id: string;
    user_id: string;
    name: string;
    shopping_date: string;
    status: string;
    estimated_total: number | null;
    real_total: number | null;
    created_at: string;
    updated_at: string;
    closed_at: string | null;
  }): ShoppingList {
    return {
      id: row.id,
      userId: row.user_id,
      name: row.name,
      shoppingDate: row.shopping_date,
      status: row.status as ShoppingListStatus,
      estimatedTotal: row.estimated_total,
      realTotal: row.real_total,
      createdAt: row.created_at,
      updatedAt: row.updated_at,
      closedAt: row.closed_at,
    };
  }

  private mapListItemRowToEntity(row: {
    id: string;
    shopping_list_id: string;
    product_id: string | null;
    manual_product_name: string | null;
    quantity: number;
    unit_price: number;
    subtotal: number;
    status: string;
    alternative_product_id: string | null;
    notes: string | null;
    created_at: string;
    updated_at: string;
  }): ShoppingListItem {
    return {
      id: row.id,
      shoppingListId: row.shopping_list_id,
      productId: row.product_id,
      manualProductName: row.manual_product_name,
      quantity: row.quantity,
      unitPrice: row.unit_price,
      subtotal: row.subtotal,
      status: row.status as ShoppingListItemStatus,
      alternativeProductId: row.alternative_product_id,
      notes: row.notes,
      createdAt: row.created_at,
      updatedAt: row.updated_at,
    };
  }
}
