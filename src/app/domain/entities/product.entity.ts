export interface Product {
  id: string;
  userId: string | null;
  categorySlug: string | null;
  barcode: string | null;
  name: string;
  brand: string | null;
  unit: string | null;
  referencePrice: number | null;
  description: string | null;
  isGlobal: boolean;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}
