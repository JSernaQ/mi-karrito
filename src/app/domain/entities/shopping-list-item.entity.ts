export type ShoppingListItemStatus =
  | 'pending'
  | 'in_cart'
  | 'purchased'
  | 'not_available'
  | 'replaced';

export interface ShoppingListItem {
  id: string;
  shoppingListId: string;
  productId: string | null;
  manualProductName: string | null;
  quantity: number;
  unitPrice: number;
  subtotal: number;
  status: ShoppingListItemStatus;
  alternativeProductId: string | null;
  notes: string | null;
  createdAt: string;
  updatedAt: string;
}
