import { Component } from '@angular/core';
import { Router } from '@angular/router';
import {
  IonBadge,
  IonButton,
  IonButtons,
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
import { LucideList, LucidePlus } from '@lucide/angular';
import { ShoppingList } from '../../../domain/entities/shopping-list.entity';
import { ShoppingListService } from '../../../core/services/shopping-list.service';

@Component({
  selector: 'app-lists',
  templateUrl: './lists.page.html',
  styleUrls: ['./lists.page.scss'],
  imports: [
    IonBadge,
    IonButton,
    IonButtons,
    IonContent,
    IonHeader,
    IonItem,
    IonLabel,
    IonList,
    IonSegment,
    IonSegmentButton,
    IonTitle,
    IonToolbar,
    LucideList,
    LucidePlus,
  ],
})
export class ListsPage {
  loading = false;
  errorMessage = '';
  filter: 'active' | 'closed' = 'active';
  lists: ShoppingList[] = [];

  constructor(
    private readonly shoppingListService: ShoppingListService,
    private readonly router: Router,
  ) {}

  async ionViewWillEnter(): Promise<void> {
    await this.loadLists();
  }

  get filteredLists(): ShoppingList[] {
    return this.lists.filter((list) => {
      if (this.filter === 'active') {
        return list.status === 'active';
      }

      return list.status === 'closed';
    });
  }

  async loadLists(): Promise<void> {
    this.loading = true;
    this.errorMessage = '';

    try {
      this.lists = await this.shoppingListService.getLists();
    } catch (error) {
      this.errorMessage = (error as Error).message;
    } finally {
      this.loading = false;
    }
  }

  async openList(listId: string): Promise<void> {
    await this.router.navigate(['/tabs/lists', listId]);
  }

  async goToNewList(): Promise<void> {
    await this.router.navigate(['/tabs/lists/new']);
  }

  onFilterChange(value: string | number | null | undefined): void {
    if (value === 'active' || value === 'closed') {
      this.filter = value;
    }
  }
}
