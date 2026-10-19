export interface PriceHistory {
  id: string;
  userId: string;
  productId: string;
  shoppingListId: string;
  shoppingListItemId: string;
  price: number;
  quantity: number;
  supermarket: string;
  purchaseDate: string;
  createdAt: string;
}
