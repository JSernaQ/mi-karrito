export interface Product {
  id: string;
  userId: string | null;
  categoryId: string | null;
  name: string;
  brand: string | null;
  unit: string | null;
  description: string | null;
  isGlobal: boolean;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}
