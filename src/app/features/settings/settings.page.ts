import { Component } from '@angular/core';
import { Router } from '@angular/router';
import {
  IonButton,
  IonContent,
  IonHeader,
  IonItem,
  IonLabel,
  IonList,
  IonTitle,
  IonToolbar,
} from '@ionic/angular/standalone';
import { LucideUser } from '@lucide/angular';
import { AuthService } from '../../core/services/auth.service';

@Component({
  selector: 'app-settings',
  templateUrl: './settings.page.html',
  styleUrls: ['./settings.page.scss'],
  imports: [
    IonButton,
    IonContent,
    IonHeader,
    IonItem,
    IonLabel,
    IonList,
    IonTitle,
    IonToolbar,
    LucideUser,
  ],
})
export class SettingsPage {
  userEmail = '';

  constructor(
    private readonly authService: AuthService,
    private readonly router: Router,
  ) {}

  async ionViewWillEnter(): Promise<void> {
    const { data } = await this.authService.getSession();
    this.userEmail = data.session?.user.email ?? '';
  }

  async signOut(): Promise<void> {
    try {
      await this.authService.signOut();
    } finally {
      await this.router.navigate(['/auth/login'], { replaceUrl: true });
    }
  }
}
