import { Injectable } from '@angular/core';
import { BehaviorSubject, Subject } from 'rxjs';
import { supabase } from '../supabase.client';
import { AuthService } from './auth.service';
import { SyncQueueItem, SyncQueueService } from './sync-queue.service';

export type SyncStatus = 'synced' | 'pending' | 'syncing' | 'error' | 'offline';

export interface SyncStatusSnapshot {
  status: SyncStatus;
  pendingCount: number;
  errorCount: number;
}

export interface SyncEvent {
  message: string;
  color: 'success' | 'warning' | 'danger' | 'medium';
}

@Injectable({
  providedIn: 'root',
})
export class SyncService {
  private processing = false;
  private autoSyncIntervalId: number | null = null;
  private onlineListenerAttached = false;
  private offlineListenerAttached = false;

  private readonly syncStatusSubject = new BehaviorSubject<SyncStatusSnapshot>({
    status: 'synced',
    pendingCount: 0,
    errorCount: 0,
  });
  private readonly syncEventSubject = new Subject<SyncEvent>();

  readonly syncStatus$ = this.syncStatusSubject.asObservable();
  readonly syncEvents$ = this.syncEventSubject.asObservable();

  constructor(
    private readonly syncQueueService: SyncQueueService,
    private readonly authService: AuthService,
  ) {}

  async processPendingQueue(limit = 20): Promise<{ processed: number; failed: number }> {
    if (!this.isOnline()) {
      await this.refreshStatusFromQueue('offline');
      return { processed: 0, failed: 0 };
    }

    const userId = await this.getCurrentUserId();
    if (!userId) {
      return { processed: 0, failed: 0 };
    }

    if (this.processing) {
      return { processed: 0, failed: 0 };
    }

    await this.refreshStatusFromQueue();
    this.processing = true;
    this.syncStatusSubject.next({
      ...this.syncStatusSubject.value,
      status: 'syncing',
    });
    let processed = 0;
    let failed = 0;

    try {
      const queue = await this.syncQueueService.getPending();
      const items = queue.slice(0, limit);

      for (const item of items) {
        await this.syncQueueService.markAsSyncing(item.id);
        try {
          await this.applyQueueItem(userId, item);
          await this.syncQueueService.markAsProcessed(item.id);
          processed += 1;
        } catch {
          await this.syncQueueService.markAsError(item.id);
          failed += 1;
        }
      }
    } finally {
      this.processing = false;
      await this.refreshStatusFromQueue();
    }

    if (processed > 0 && failed === 0) {
      this.syncEventSubject.next({
        message: `Sincronizado: ${processed} cambios`,
        color: 'success',
      });
    }

    if (failed > 0) {
      this.syncEventSubject.next({
        message: `Sincronizacion con errores: ${failed}`,
        color: 'warning',
      });
    }

    return { processed, failed };
  }

  async retryAllErrors(): Promise<void> {
    const queue = await this.syncQueueService.getAll();
    const errors = queue.filter((item) => item.status === 'error');

    for (const item of errors) {
      await this.syncQueueService.markAsPending(item.id);
    }
  }

  startAutoSync(): void {
    if (!this.onlineListenerAttached) {
      window.addEventListener('online', this.handleOnline);
      this.onlineListenerAttached = true;
    }

    if (!this.offlineListenerAttached) {
      window.addEventListener('offline', this.handleOffline);
      this.offlineListenerAttached = true;
    }

    if (this.autoSyncIntervalId === null) {
      this.autoSyncIntervalId = window.setInterval(() => {
        this.processPendingQueue().catch(() => undefined);
      }, 30000);
    }

    this.processPendingQueue().catch(() => undefined);
  }

  stopAutoSync(): void {
    if (this.onlineListenerAttached) {
      window.removeEventListener('online', this.handleOnline);
      this.onlineListenerAttached = false;
    }

    if (this.offlineListenerAttached) {
      window.removeEventListener('offline', this.handleOffline);
      this.offlineListenerAttached = false;
    }

    if (this.autoSyncIntervalId !== null) {
      window.clearInterval(this.autoSyncIntervalId);
      this.autoSyncIntervalId = null;
    }
  }

  private async applyQueueItem(userId: string, item: SyncQueueItem): Promise<void> {
    switch (item.entityName) {
      case 'shopping_lists':
        await this.applyShoppingListOperation(userId, item);
        return;
      case 'shopping_list_items':
        await this.applyShoppingListItemOperation(item);
        return;
      case 'products':
        await this.applyProductOperation(userId, item);
        return;
      case 'price_history':
        await this.applyPriceHistoryOperation(userId, item);
        return;
      default:
        throw new Error(`Entidad no soportada en sync: ${item.entityName}`);
    }
  }

  private readonly handleOnline = (): void => {
    this.syncEventSubject.next({
      message: 'Conexion recuperada. Sincronizando...',
      color: 'success',
    });
    this.processPendingQueue().catch(() => undefined);
  };

  private readonly handleOffline = (): void => {
    this.syncStatusSubject.next({
      ...this.syncStatusSubject.value,
      status: 'offline',
    });
    this.syncEventSubject.next({
      message: 'Sin conexion. Guardando cambios localmente.',
      color: 'medium',
    });
  };

  private isOnline(): boolean {
    if (typeof navigator === 'undefined') {
      return true;
    }

    return navigator.onLine;
  }

  private async getCurrentUserId(): Promise<string | null> {
    const { data, error } = await this.authService.getSession();
    if (error) {
      return null;
    }

    return data.session?.user.id ?? null;
  }

  private async refreshStatusFromQueue(
    forcedStatus?: SyncStatus,
  ): Promise<void> {
    const stats = await this.syncQueueService.getStats();

    let status: SyncStatus;
    if (forcedStatus) {
      status = forcedStatus;
    } else if (stats.syncing > 0) {
      status = 'syncing';
    } else if (stats.error > 0) {
      status = 'error';
    } else if (stats.pending > 0) {
      status = 'pending';
    } else {
      status = this.isOnline() ? 'synced' : 'offline';
    }

    this.syncStatusSubject.next({
      status,
      pendingCount: stats.pending,
      errorCount: stats.error,
    });
  }

  private async applyShoppingListOperation(userId: string, item: SyncQueueItem): Promise<void> {
    const payload = item.payload as { name?: string; shoppingDate?: string } | { listId?: string };

    if (item.operationType === 'create') {
      const { error } = await supabase.from('shopping_lists').insert({
        user_id: userId,
        name: (payload as { name?: string }).name?.trim() ?? 'Lista',
        shopping_date:
          (payload as { shoppingDate?: string }).shoppingDate ?? new Date().toISOString().slice(0, 10),
        status: 'active',
      });
      if (error) {
        throw new Error(error.message);
      }
      return;
    }

    if (item.operationType === 'update') {
      const updatePayload: Record<string, unknown> = {};
      if ((payload as { name?: string }).name) {
        updatePayload['name'] = (payload as { name: string }).name.trim();
      }
      if ((payload as { shoppingDate?: string }).shoppingDate) {
        updatePayload['shopping_date'] = (payload as { shoppingDate: string }).shoppingDate;
      }

      const { error } = await supabase
        .from('shopping_lists')
        .update(updatePayload)
        .eq('id', item.entityId)
        .eq('user_id', userId);

      if (error) {
        throw new Error(error.message);
      }
      return;
    }

    const { error } = await supabase
      .from('shopping_lists')
      .delete()
      .eq('id', item.entityId)
      .eq('user_id', userId);
    if (error) {
      throw new Error(error.message);
    }
  }

  private async applyShoppingListItemOperation(item: SyncQueueItem): Promise<void> {
    if (item.operationType === 'create') {
      const payload = item.payload as {
        listId: string;
        name?: string;
        productName?: string;
        productId?: string;
        quantity: number;
        unitPrice: number;
      };

      const { error } = await supabase.from('shopping_list_items').insert({
        shopping_list_id: payload.listId,
        product_id: payload.productId ?? null,
        manual_product_name: payload.productName ?? payload.name ?? null,
        quantity: payload.quantity,
        unit_price: payload.unitPrice,
        subtotal: payload.quantity * payload.unitPrice,
        status: 'pending',
      });

      if (error) {
        throw new Error(error.message);
      }
      return;
    }

    if (item.operationType === 'update') {
      const payload = item.payload as {
        name?: string;
        quantity?: number;
        unitPrice?: number;
        status?: string;
      };

      const quantity = payload.quantity ?? 1;
      const unitPrice = payload.unitPrice ?? 0;

      const { error } = await supabase
        .from('shopping_list_items')
        .update({
          manual_product_name: payload.name?.trim() ?? null,
          quantity,
          unit_price: unitPrice,
          subtotal: quantity * unitPrice,
          status: payload.status ?? 'pending',
        })
        .eq('id', item.entityId);

      if (error) {
        throw new Error(error.message);
      }
      return;
    }

    const { error } = await supabase
      .from('shopping_list_items')
      .delete()
      .eq('id', item.entityId);
    if (error) {
      throw new Error(error.message);
    }
  }

  private async applyProductOperation(userId: string, item: SyncQueueItem): Promise<void> {
    if (item.operationType !== 'create') {
      return;
    }

    const payload = item.payload as {
      name: string;
      brand?: string;
      unit?: string;
      description?: string;
    };

    const { error } = await supabase.from('products').insert({
      user_id: userId,
      name: payload.name.trim(),
      brand: payload.brand?.trim() || null,
      unit: payload.unit?.trim() || null,
      description: payload.description?.trim() || null,
      is_global: false,
      is_active: true,
    });

    if (error) {
      throw new Error(error.message);
    }
  }

  private async applyPriceHistoryOperation(userId: string, item: SyncQueueItem): Promise<void> {
    if (item.operationType !== 'create') {
      return;
    }

    const payload = item.payload as Array<{
      id: string;
      productId: string | null;
      shoppingListId: string;
      quantity: number;
      unitPrice: number;
      createdAt: string;
    }>;

    if (!Array.isArray(payload) || !payload.length) {
      return;
    }

    const rows = payload.map((entry) => ({
      user_id: userId,
      product_id: entry.productId,
      shopping_list_id: entry.shoppingListId,
      shopping_list_item_id: entry.id,
      price: entry.unitPrice,
      quantity: entry.quantity,
      supermarket: 'Supermercado',
      purchase_date: entry.createdAt.slice(0, 10),
    }));

    const { error } = await supabase.from('price_history').insert(rows);
    if (error) {
      throw new Error(error.message);
    }
  }

}
