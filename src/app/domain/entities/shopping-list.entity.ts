export type ShoppingListStatus = 'active' | 'closed' | 'cancelled';

export interface ShoppingList {
  id: string;
  userId: string;
  name: string;
  shoppingDate: string;
  status: ShoppingListStatus;
  estimatedTotal: number | null;
  realTotal: number | null;
  createdAt: string;
  updatedAt: string;
  closedAt: string | null;
}
