import { Component } from '@angular/core';
import { DatePipe, DecimalPipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {
  IonButton,
  IonButtons,
  IonContent,
  IonHeader,
  IonInput,
  IonItem,
  IonLabel,
  IonList,
  IonModal,
  IonSelect,
  IonSelectOption,
  IonSearchbar,
  IonText,
  IonTitle,
  IonToolbar,
  ToastController,
} from '@ionic/angular/standalone';
import { Product } from '../../domain/entities/product.entity';
import { ProductService } from '../../core/services/product.service';
import { HistoryService } from '../../core/services/history.service';
import { PriceHistory } from '../../domain/entities/price-history.entity';
import {
  LucideApple,
  LucideArrowLeft,
  LucideCupSoda,
  LucideDog,
  LucideDrumstick,
  LucideMilk,
  LucidePackage,
  LucidePackageOpen,
  LucidePlus,
  LucideScanBarcode,
  LucideSnowflake,
  LucideSparkles,
  LucideSprayCan,
  LucideWheat,
  LucideWine,
} from '@lucide/angular';
import { CATEGORIES } from '../../core/constants/categories';

@Component({
  selector: 'app-products',
  templateUrl: './products.page.html',
  styleUrls: ['./products.page.scss'],
  imports: [
    FormsModule,
    DatePipe,
    DecimalPipe,
    IonButton,
    IonButtons,
    IonContent,
    IonHeader,
    IonInput,
    IonItem,
    IonLabel,
    IonList,
    IonModal,
    IonSelect,
    IonSelectOption,
    IonSearchbar,
    IonText,
    IonTitle,
    IonToolbar,
    LucideApple,
    LucideArrowLeft,
    LucideCupSoda,
    LucideDog,
    LucideDrumstick,
    LucideMilk,
    LucidePackage,
    LucidePackageOpen,
    LucidePlus,
    LucideScanBarcode,
    LucideSnowflake,
    LucideSparkles,
    LucideSprayCan,
    LucideWheat,
    LucideWine,
  ],
})
export class ProductsPage {
  query = '';
  loading = false;
  errorMessage = '';
  products: Product[] = [];
  showCreateModal = false;
  showProductModal = false;
  historyByProductId: Record<string, PriceHistory[]> = {};
  selectedProduct: Product | null = null;
  editName = '';
  editBrand = '';
  editUnit = 'unidad';
  editPrice: number | null = null;
  editCategorySlug = '';
  editBarcode = '';

  newName = '';
  newBrand = '';
  newUnit = 'unidad';
  newPrice: number | null = null;
  newCategorySlug = '';
  newBarcode = '';
  newScanning = false;
  saving = false;
  deleting = false;

  readonly unitOptions = ['unidad', 'kg', 'g', 'l', 'ml', 'paquete', 'docena', 'libra'];
  readonly categories = CATEGORIES;

  constructor(
    private readonly productService: ProductService,
    private readonly historyService: HistoryService,
    private readonly toastController: ToastController,
  ) {}

  async ionViewWillEnter(): Promise<void> {
    await Promise.all([this.search(), this.loadPriceHistory()]);
  }

  async search(): Promise<void> {
    this.loading = true;
    this.errorMessage = '';
    try {
      this.products = await this.productService.getProducts(this.query);
    } catch (error) {
      this.errorMessage = (error as Error).message;
    } finally {
      this.loading = false;
    }
  }

  async createProduct(): Promise<void> {
    this.errorMessage = '';

    if (!this.newName.trim()) {
      this.errorMessage = 'El nombre del producto es obligatorio';
      return;
    }

    this.saving = true;
    try {
      const created = await this.productService.createProduct({
        name: this.newName,
        brand: this.newBrand,
        unit: this.newUnit,
        referencePrice: this.newPrice ?? undefined,
        categorySlug: this.newCategorySlug || undefined,
        barcode: this.newBarcode || undefined,
      });
      this.products = [created, ...this.products];
      this.newName = '';
      this.newBrand = '';
      this.newUnit = 'unidad';
      this.newPrice = null;
      this.newCategorySlug = '';
      this.newBarcode = '';
      this.showCreateModal = false;
    } catch (error) {
      this.errorMessage = (error as Error).message;
    } finally {
      this.saving = false;
    }
  }

  openCreateModal(): void {
    this.newCategorySlug = '';
    this.newBarcode = '';
    this.showCreateModal = true;
  }

  closeCreateModal(): void {
    this.showCreateModal = false;
  }

  getProductHistory(productId: string): PriceHistory[] {
    return this.historyByProductId[productId] ?? [];
  }

  getLatestPrice(productId: string): number | null {
    const latest = this.getProductHistory(productId)[0];
    return latest ? latest.price : null;
  }

  getProductInitial(product: Product): string {
    const label = (product.name || 'P').trim();
    return label.charAt(0).toUpperCase();
  }

  openProductModal(product: Product): void {
    this.selectedProduct = product;
    this.editName = product.name;
    this.editBrand = product.brand ?? '';
    this.editUnit = product.unit ?? 'unidad';
    this.editPrice = product.referencePrice;
    this.editCategorySlug = product.categorySlug ?? '';
    this.editBarcode = product.barcode ?? '';
    this.showProductModal = true;
  }

  closeProductModal(): void {
    this.showProductModal = false;
    this.selectedProduct = null;
  }

  async applyLocalEdits(): Promise<void> {
    if (!this.selectedProduct || !this.editName.trim()) {
      return;
    }

    this.saving = true;
    try {
      const updated = await this.productService.updateProduct(this.selectedProduct.id, {
        name: this.editName.trim(),
        brand: this.editBrand.trim() || undefined,
        unit: this.editUnit || undefined,
        referencePrice: this.editPrice,
        categorySlug: this.editCategorySlug || undefined,
        barcode: this.editBarcode || undefined,
      });

      this.products = this.products.map((item) =>
        item.id === updated.id ? updated : item,
      );
      this.selectedProduct = updated;
      this.closeProductModal();
    } catch (error) {
      this.errorMessage = (error as Error).message;
    } finally {
      this.saving = false;
    }
  }

  async deleteProduct(): Promise<void> {
    if (!this.selectedProduct) return;

    this.deleting = true;
    try {
      await this.productService.deleteProduct(this.selectedProduct.id);
      this.products = this.products.filter((p) => p.id !== this.selectedProduct!.id);
      this.closeProductModal();
    } catch (error) {
      this.errorMessage = (error as Error).message;
    } finally {
      this.deleting = false;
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
      this.newScanning = true;

      const result = await BarcodeScanner.startScan();
      if (result.hasContent) {
        if (this.showProductModal) {
          this.editBarcode = result.content;
        } else {
          this.newBarcode = result.content;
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
      const { BarcodeScanner } = await import('@capacitor-community/barcode-scanner');
      BarcodeScanner.showBackground();
      BarcodeScanner.stopScan();
      document.body.classList.remove('scanner-active');
      this.newScanning = false;
    }
  }

  private async loadPriceHistory(): Promise<void> {
    try {
      const history = await this.historyService.getPriceHistory();
      this.historyByProductId = history.reduce<Record<string, PriceHistory[]>>((acc, item) => {
        if (!item.productId) {
          return acc;
        }
        if (!acc[item.productId]) {
          acc[item.productId] = [];
        }
        if (acc[item.productId].length < 3) {
          acc[item.productId].push(item);
        }
        return acc;
      }, {});
    } catch {
      this.historyByProductId = {};
    }
  }
}
