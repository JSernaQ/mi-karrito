import { DecimalPipe } from '@angular/common';
import { Component } from '@angular/core';
import {
  IonContent,
  IonHeader,
  IonItem,
  IonLabel,
  IonList,
  IonSegment,
  IonSegmentButton,
  IonTitle,
  IonToolbar,
} from '@ionic/angular/standalone';
import { LucideArchive, LucideTrendingDown } from '@lucide/angular';
import { PriceHistory } from '../../domain/entities/price-history.entity';
import { ShoppingList } from '../../domain/entities/shopping-list.entity';
import { HistoryService } from '../../core/services/history.service';

@Component({
  selector: 'app-history',
  templateUrl: './history.page.html',
  styleUrls: ['./history.page.scss'],
  imports: [
    DecimalPipe,
    IonContent,
    IonHeader,
    IonItem,
    IonLabel,
    IonList,
    IonSegment,
    IonSegmentButton,
    IonTitle,
    IonToolbar,
    LucideArchive,
    LucideTrendingDown,
  ],
})
export class HistoryPage {
  view: 'lists' | 'prices' = 'lists';
  loading = false;
  errorMessage = '';
  closedLists: ShoppingList[] = [];
  priceHistory: PriceHistory[] = [];

  constructor(private readonly historyService: HistoryService) {}

  async ionViewWillEnter(): Promise<void> {
    await this.load();
  }

  async load(): Promise<void> {
    this.loading = true;
    this.errorMessage = '';
    try {
      const [closedLists, priceHistory] = await Promise.all([
        this.historyService.getClosedLists(),
        this.historyService.getPriceHistory(),
      ]);
      this.closedLists = closedLists;
      this.priceHistory = priceHistory;
    } catch (error) {
      this.errorMessage = (error as Error).message;
    } finally {
      this.loading = false;
    }
  }

  onViewChange(value: string | number | null | undefined): void {
    if (value === 'lists' || value === 'prices') {
      this.view = value;
    }
  }
}
