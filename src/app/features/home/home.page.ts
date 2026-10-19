import { DecimalPipe } from '@angular/common';
import { Component } from '@angular/core';
import { Router } from '@angular/router';
import {
  IonButton,
  IonContent,
  IonHeader,
  IonTitle,
  IonToolbar,
} from '@ionic/angular/standalone';
import {
  LucideArchive,
  LucideChevronRight,
  LucidePackage,
  LucidePlus,
} from '@lucide/angular';
import { AuthService } from '../../core/services/auth.service';
import { ShoppingListService } from '../../core/services/shopping-list.service';
import { ShoppingList } from '../../domain/entities/shopping-list.entity';

@Component({
  selector: 'app-home',
  templateUrl: './home.page.html',
  styleUrls: ['./home.page.scss'],
  imports: [
    DecimalPipe,
    IonButton,
    IonContent,
    IonHeader,
    IonTitle,
    IonToolbar,
    LucideArchive,
    LucideChevronRight,
    LucidePackage,
    LucidePlus,
  ],
})
export class HomePage {
  activeList: ShoppingList | null = null;
  monthlyTotal = 0;
  closedCount = 0;
  loading = true;

  constructor(
    private readonly authService: AuthService,
    private readonly shoppingListService: ShoppingListService,
    private readonly router: Router,
  ) {}

  async ionViewWillEnter(): Promise<void> {
    this.loading = true;
    try {
      const lists = await this.shoppingListService.getLists();
      this.activeList = lists.find((l) => l.status === 'active') ?? null;

      const closed = lists.filter(
        (l) => l.status === 'closed' && l.realTotal
      );
      this.closedCount = closed.length;
      this.monthlyTotal = closed.reduce((sum, l) => sum + (l.realTotal ?? 0), 0);
    } catch {
      this.activeList = null;
    } finally {
      this.loading = false;
    }
  }

  goToList(listId: string): void {
    this.router.navigate(['/tabs/lists', listId]);
  }

  goToNewList(): void {
    this.router.navigate(['/tabs/lists', 'new']);
  }

  goToProducts(): void {
    this.router.navigate(['/tabs/products']);
  }

  goToHistory(): void {
    this.router.navigate(['/tabs/history']);
  }
}
