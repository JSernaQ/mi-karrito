import { Location } from '@angular/common';
import { Component } from '@angular/core';
import { DecimalPipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import {
  IonButton,
  IonButtons,
  IonContent,
  IonHeader,
  IonInput,
  IonItem,
  IonLabel,
  IonList,
  IonSelect,
  IonSelectOption,
  IonSearchbar,
  IonTitle,
  IonToolbar,
  ToastController,
} from '@ionic/angular/standalone';
import { LucideArrowLeft, LucideScanBarcode, LucideShoppingCart, LucideTrash2 } from '@lucide/angular';
import { ShoppingListItem, ShoppingListItemStatus } from '../../../domain/entities/shopping-list-item.entity';
import { ShoppingList } from '../../../domain/entities/shopping-list.entity';
import { ShoppingListService } from '../../../core/services/shopping-list.service';
import { Product } from '../../../domain/entities/product.entity';
import { ProductService } from '../../../core/services/product.service';

@Component({
  selector: 'app-list-detail',
  templateUrl: './list-detail.page.html',
  styleUrls: ['./list-detail.page.scss'],
  imports: [
    FormsModule,
    DecimalPipe,
    RouterLink,
    IonButton,
    IonButtons,
    IonContent,
    IonHeader,
    IonInput,
    IonItem,
    IonLabel,
    IonList,
    IonSelect,
    IonSelectOption,
    IonSearchbar,
    IonTitle,
    IonToolbar,
    LucideArrowLeft,
    LucideScanBarcode,
    LucideShoppingCart,
    LucideTrash2,
  ],
})
export class ListDetailPage {
  listId = '';
  list: ShoppingList | null = null;
  items: ShoppingListItem[] = [];


  productQuery = '';
  productQuantity = 1;
  productUnitPrice = 0;
  products: Product[] = [];
  selectedProductId: string | null = null;

  loading = false;
  saving = false;
  scanning = false;

  readonly statuses: ShoppingListItemStatus[] = [
    'pending',
    'in_cart',
    'purchased',
    'not_available',
    'replaced',
  ];

  constructor(
    private readonly activatedRoute: ActivatedRoute,
    private readonly router: Router,
    private readonly shoppingListService: ShoppingListService,
    private readonly productService: ProductService,
    private readonly location: Location,
    private readonly toastController: ToastController,
  ) {}

  goBack(): void {
    this.location.back();
  }

  private async showError(message: string): Promise<void> {
    const toast = await this.toastController.create({
      message,
      duration: 3000,
      position: 'bottom',
      color: 'danger',
      buttons: [{ icon: 'close-outline', role: 'cancel' }],
    });
    await toast.present();
  }

  async ngOnInit(): Promise<void> {
    const id = this.activatedRoute.snapshot.paramMap.get('id');
    if (!id) {
      this.showError('No se encontro la lista');
      return;
    }

    this.listId = id;
    await this.loadData();
    await this.searchProducts();
  }

  get selectedProduct(): Product | undefined {
    return this.products.find((product) => product.id === this.selectedProductId);
  }

  get total(): number {
    return this.items
      .filter((item) => item.status === 'in_cart' || item.status === 'purchased')
      .reduce((acc, item) => acc + item.subtotal, 0);
  }

  async searchProducts(): Promise<void> {
    try {
      this.products = await this.productService.getProducts(this.productQuery);
    } catch (error) {
      this.showError((error as Error).message);
    }
  }

  async addProductItem(): Promise<void> {

    const product = this.selectedProduct;
    if (!product) {
      this.showError('Selecciona un producto');
      return;
    }

    if (this.productQuantity <= 0) {
      this.showError('La cantidad debe ser mayor que cero');
      return;
    }

    if (this.productUnitPrice < 0) {
      this.showError('El precio no puede ser negativo');
      return;
    }

    this.saving = true;
    try {
      const item = await this.shoppingListService.addProductItem(this.listId, {
        productId: product.id,
        productName: product.name,
        quantity: this.productQuantity,
        unitPrice: this.productUnitPrice,
      });

      this.items = [...this.items, item];
      this.selectedProductId = null;
      this.productQuantity = 1;
      this.productUnitPrice = 0;
    } catch (error) {
      this.showError((error as Error).message);
    } finally {
      this.saving = false;
    }
  }

  async updateStatus(item: ShoppingListItem, status: ShoppingListItemStatus): Promise<void> {
    try {
      const updated = await this.shoppingListService.updateItem(item.id, {
        name: item.manualProductName ?? '',
        quantity: item.quantity,
        unitPrice: item.unitPrice,
        status,
      });

      this.items = this.items.map((current) =>
        current.id === item.id ? updated : current,
      );
    } catch (error) {
      this.showError((error as Error).message);
    }
  }

  async deleteItem(itemId: string): Promise<void> {
    try {
      await this.shoppingListService.deleteItem(itemId);
      this.items = this.items.filter((item) => item.id !== itemId);
    } catch (error) {
      this.showError((error as Error).message);
    }
  }

  async scanBarcode(): Promise<void> {
    try {
      const { BarcodeScanner } = await import('@capacitor-community/barcode-scanner');

      const status = await BarcodeScanner.checkPermission({ force: false });

      if (!status.granted) {
        if (status.denied) {
          const toast = await this.toastController.create({
            message: 'Habilita la cámara en los ajustes de la app para escanear',
            duration: 4000,
            position: 'bottom',
            color: 'warning',
          });
          await toast.present();
          return;
        }
        const forced = await BarcodeScanner.checkPermission({ force: true });
        if (!forced.granted) {
          return;
        }
      }

      document.body.classList.add('scanner-active');
      BarcodeScanner.hideBackground();
      this.scanning = true;

      const result = await BarcodeScanner.startScan();

      if (result.hasContent) {
        const barcode = result.content;
        const product = await this.productService.getProductByBarcode(barcode);

        if (product) {
          const existingItem = this.items.find((item) => item.productId === product.id);

          if (existingItem) {
            await this.updateStatus(existingItem, 'in_cart');
            const toast = await this.toastController.create({
              message: `${product.name} marcado como en carrito`,
              duration: 2000,
              position: 'bottom',
              color: 'success',
            });
            await toast.present();
          } else {
            const add = window.confirm(`"${product.name}" no está en la lista. ¿Quieres agregarlo?`);
            if (add) {
              const item = await this.shoppingListService.addProductItem(this.listId, {
                productId: product.id,
                productName: product.name,
                quantity: 1,
                unitPrice: product.referencePrice ?? 0,
              });
              this.items = [...this.items, item];
            }
          }
        } else {
          const toast = await this.toastController.create({
            message: 'Producto no encontrado. Regístralo primero en Productos.',
            duration: 3000,
            position: 'bottom',
            color: 'warning',
          });
          await toast.present();
        }
      }
    } catch {
      const toast = await this.toastController.create({
        message: 'Escáner no disponible en esta plataforma',
        duration: 3000,
        position: 'bottom',
        color: 'warning',
      });
      await toast.present();
    } finally {
      try {
        const { BarcodeScanner } = await import('@capacitor-community/barcode-scanner');
        BarcodeScanner.showBackground();
        BarcodeScanner.stopScan();
      } catch { /* ignore */ }
      document.body.classList.remove('scanner-active');
      this.scanning = false;
    }
  }

  async closeList(): Promise<void> {
    try {
      this.list = await this.shoppingListService.closeList(this.listId);
    } catch (error) {
      this.showError((error as Error).message);
    }
  }

  async deleteList(): Promise<void> {
    try {
      await this.shoppingListService.deleteList(this.listId);
      await this.router.navigate(['/tabs/lists']);
    } catch (error) {
      this.showError((error as Error).message);
    }
  }

  statusLabel(status: ShoppingListItemStatus): string {
    const labels: Record<ShoppingListItemStatus, string> = {
      pending: 'Pendiente',
      in_cart: 'En carrito',
      purchased: 'Comprado',
      not_available: 'No disponible',
      replaced: 'Reemplazado',
    };

    return labels[status];
  }

  private async loadData(): Promise<void> {
    this.loading = true;

    try {
      const [list, items] = await Promise.all([
        this.shoppingListService.getListById(this.listId),
        this.shoppingListService.getItemsByList(this.listId),
      ]);

      this.list = list;
      this.items = items;
    } catch (error) {
      this.showError((error as Error).message);
    } finally {
      this.loading = false;
    }
  }
}
