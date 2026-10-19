import { Injectable } from '@angular/core';
import { Product } from '../../domain/entities/product.entity';
import { ProductRepository } from '../../data/repositories/product.repository';
import { AuthService } from './auth.service';
import { SyncQueueService } from './sync-queue.service';

@Injectable({ providedIn: 'root' })
export class ProductService {
  constructor(
    private readonly productRepository: ProductRepository,
    private readonly authService: AuthService,
    private readonly syncQueueService: SyncQueueService,
  ) {}

  async getProducts(query = ''): Promise<Product[]> {
    const userId = await this.requireUserId();
    const { data, error } = await this.productRepository.getProducts(userId, query);

    if (error) {
      throw new Error(error.message);
    }

    return (data ?? []).map((row) => this.mapRow(row));
  }

  async createProduct(input: {
    name: string;
    brand?: string;
    unit?: string;
    referencePrice?: number;
    description?: string;
    categorySlug?: string;
    barcode?: string;
  }): Promise<Product> {
    const userId = await this.requireUserId();

    try {
      const { data, error } = await this.productRepository.createProduct({
        user_id: userId,
        name: input.name.trim(),
        category_slug: input.categorySlug?.trim() || null,
        barcode: input.barcode?.trim() || null,
        brand: input.brand?.trim() || null,
        unit: input.unit?.trim() || null,
        reference_price: input.referencePrice ?? null,
        description: input.description?.trim() || null,
        is_global: false,
        is_active: true,
      });

      if (error) {
        throw new Error(error.message);
      }

      return this.mapRow(data);
    } catch (error) {
      await this.syncQueueService.enqueue({
        entityName: 'products',
        entityId: `local-${Date.now()}`,
        operationType: 'create',
        payload: input,
      });
      throw error;
    }
  }

  async updateProduct(
    productId: string,
    input: {
      name: string;
      brand?: string;
      unit?: string;
      referencePrice?: number | null;
      categorySlug?: string;
      barcode?: string;
    },
  ): Promise<Product> {
    const userId = await this.requireUserId();

    try {
      const { data, error } = await this.productRepository.updateProduct(userId, productId, {
        name: input.name.trim(),
        category_slug: input.categorySlug?.trim() || null,
        barcode: input.barcode?.trim() || null,
        brand: input.brand?.trim() || null,
        unit: input.unit?.trim() || null,
        reference_price: input.referencePrice ?? null,
      });

      if (error) {
        throw new Error(error.message);
      }

      return this.mapRow(data);
    } catch (error) {
      await this.syncQueueService.enqueue({
        entityName: 'products',
        entityId: productId,
        operationType: 'update',
        payload: input,
      });
      throw error;
    }
  }

  async deleteProduct(productId: string): Promise<void> {
    const userId = await this.requireUserId();
    const { error } = await this.productRepository.deleteProduct(userId, productId);
    if (error) {
      throw new Error(error.message);
    }
  }

  async getProductByBarcode(barcode: string): Promise<Product | null> {
    const userId = await this.requireUserId();
    const { data, error } = await this.productRepository.getProductByBarcode(barcode, userId);

    if (error) {
      throw new Error(error.message);
    }

    return data ? this.mapRow(data) : null;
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

  private mapRow(row: {
    id: string;
    user_id: string | null;
    category_slug: string | null;
    barcode: string | null;
    name: string;
    brand: string | null;
    unit: string | null;
    reference_price: number | null;
    description: string | null;
    is_global: boolean;
    is_active: boolean;
    created_at: string;
    updated_at: string;
  }): Product {
    return {
      id: row.id,
      userId: row.user_id,
      categorySlug: row.category_slug,
      barcode: row.barcode,
      name: row.name,
      brand: row.brand,
      unit: row.unit,
      referencePrice: row.reference_price,
      description: row.description,
      isGlobal: row.is_global,
      isActive: row.is_active,
      createdAt: row.created_at,
      updatedAt: row.updated_at,
    };
  }
}
