import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { Location } from '@angular/common';
import {
  IonButton,
  IonButtons,
  IonContent,
  IonHeader,
  IonInput,
  IonItem,
  IonLabel,
  IonText,
  IonTitle,
  IonToolbar,
} from '@ionic/angular/standalone';
import { LucideArrowLeft } from '@lucide/angular';
import { ShoppingListService } from '../../../core/services/shopping-list.service';

@Component({
  selector: 'app-list-form',
  templateUrl: './list-form.page.html',
  styleUrls: ['./list-form.page.scss'],
  imports: [
    FormsModule,
    IonButton,
    IonButtons,
    IonContent,
    IonHeader,
    IonInput,
    IonItem,
    IonLabel,
    IonText,
    IonTitle,
    IonToolbar,
    LucideArrowLeft,
  ],
})
export class ListFormPage {
  listId: string | null = null;
  name = '';
  shoppingDate = new Date().toISOString().slice(0, 10);
  loading = false;
  errorMessage = '';

  constructor(
    private readonly activatedRoute: ActivatedRoute,
    private readonly router: Router,
    private readonly shoppingListService: ShoppingListService,
    private readonly location: Location,
  ) {}

  async ngOnInit(): Promise<void> {
    this.listId = this.activatedRoute.snapshot.paramMap.get('id');

    if (!this.listId) {
      return;
    }

    this.loading = true;
    try {
      const list = await this.shoppingListService.getListById(this.listId);
      this.name = list.name;
      this.shoppingDate = list.shoppingDate;
    } catch (error) {
      this.errorMessage = (error as Error).message;
    } finally {
      this.loading = false;
    }
  }

  goBack(): void {
    this.location.back();
  }

  async submit(): Promise<void> {
    this.errorMessage = '';

    if (!this.name.trim()) {
      this.errorMessage = 'El nombre de la lista es obligatorio';
      return;
    }

    this.loading = true;

    try {
      if (this.listId) {
        await this.shoppingListService.updateList(this.listId, {
          name: this.name,
          shoppingDate: this.shoppingDate,
        });
      } else {
        await this.shoppingListService.createList({
          name: this.name,
          shoppingDate: this.shoppingDate,
        });
      }

      await this.router.navigate(['/tabs/lists']);
    } catch (error) {
      this.errorMessage = (error as Error).message;
    } finally {
      this.loading = false;
    }
  }
}
