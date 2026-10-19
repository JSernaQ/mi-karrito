import { Injectable } from '@angular/core';
import { StorageService } from './storage.service';

export type SyncOperationType = 'create' | 'update' | 'delete';

export interface SyncQueueItem {
  id: string;
  entityName: string;
  entityId: string;
  operationType: SyncOperationType;
  payload: unknown;
  status: 'pending' | 'syncing' | 'error';
  retryCount: number;
  createdAt: string;
  updatedAt: string;
}

export interface SyncQueueStats {
  pending: number;
  syncing: number;
  error: number;
  total: number;
}

@Injectable({
  providedIn: 'root',
})
export class SyncQueueService {
  private readonly storageKey = 'sync_queue';

  constructor(private readonly storageService: StorageService) {}

  async enqueue(input: {
    entityName: string;
    entityId: string;
    operationType: SyncOperationType;
    payload: unknown;
  }): Promise<SyncQueueItem> {
    const now = new Date().toISOString();
    const item: SyncQueueItem = {
      id: this.generateId(),
      entityName: input.entityName,
      entityId: input.entityId,
      operationType: input.operationType,
      payload: input.payload,
      status: 'pending',
      retryCount: 0,
      createdAt: now,
      updatedAt: now,
    };

    const queue = await this.getQueue();
    queue.push(item);
    await this.storageService.set(this.storageKey, queue);
    return item;
  }

  async getPending(): Promise<SyncQueueItem[]> {
    const queue = await this.getQueue();
    return queue.filter((item) => item.status !== 'syncing');
  }

  async getAll(): Promise<SyncQueueItem[]> {
    return this.getQueue();
  }

  async getStats(): Promise<SyncQueueStats> {
    const queue = await this.getQueue();
    const pending = queue.filter((item) => item.status === 'pending').length;
    const syncing = queue.filter((item) => item.status === 'syncing').length;
    const error = queue.filter((item) => item.status === 'error').length;

    return {
      pending,
      syncing,
      error,
      total: queue.length,
    };
  }

  async markAsSyncing(itemId: string): Promise<void> {
    await this.updateItem(itemId, (item) => ({
      ...item,
      status: 'syncing',
      updatedAt: new Date().toISOString(),
    }));
  }

  async markAsError(itemId: string): Promise<void> {
    await this.updateItem(itemId, (item) => ({
      ...item,
      status: 'error',
      retryCount: item.retryCount + 1,
      updatedAt: new Date().toISOString(),
    }));
  }

  async markAsPending(itemId: string): Promise<void> {
    await this.updateItem(itemId, (item) => ({
      ...item,
      status: 'pending',
      updatedAt: new Date().toISOString(),
    }));
  }

  async markAsProcessed(itemId: string): Promise<void> {
    const queue = await this.getQueue();
    const updatedQueue = queue.filter((item) => item.id !== itemId);
    await this.storageService.set(this.storageKey, updatedQueue);
  }

  private async getQueue(): Promise<SyncQueueItem[]> {
    return (await this.storageService.get<SyncQueueItem[]>(this.storageKey)) ?? [];
  }

  private async updateItem(
    itemId: string,
    updater: (item: SyncQueueItem) => SyncQueueItem,
  ): Promise<void> {
    const queue = await this.getQueue();
    const updatedQueue = queue.map((item) =>
      item.id === itemId ? updater(item) : item,
    );
    await this.storageService.set(this.storageKey, updatedQueue);
  }

  private generateId(): string {
    return `${Date.now()}-${Math.random().toString(16).slice(2)}`;
  }
}
