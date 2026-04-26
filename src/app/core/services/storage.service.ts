import { Injectable } from '@angular/core';
import { Storage } from '@ionic/storage-angular';

@Injectable({
  providedIn: 'root',
})
export class StorageService {
  private appStorage: Storage | null = null;

  constructor(private readonly storage: Storage) {}

  async init(): Promise<Storage> {
    if (this.appStorage) {
      return this.appStorage;
    }

    this.appStorage = await this.storage.create();
    return this.appStorage;
  }

  async set<T>(key: string, value: T): Promise<void> {
    const storage = await this.getStorage();
    await storage.set(key, value);
  }

  async get<T>(key: string): Promise<T | null> {
    const storage = await this.getStorage();
    const value = await storage.get(key);
    return value as T | null;
  }

  async remove(key: string): Promise<void> {
    const storage = await this.getStorage();
    await storage.remove(key);
  }

  async clear(): Promise<void> {
    const storage = await this.getStorage();
    await storage.clear();
  }

  private async getStorage(): Promise<Storage> {
    if (!this.appStorage) {
      await this.init();
    }

    if (!this.appStorage) {
      throw new Error('Storage not initialized');
    }

    return this.appStorage;
  }
}
