import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import {
  IonButton,
  IonCard,
  IonCardContent,
  IonCardHeader,
  IonCardTitle,
  IonContent,
  IonInput,
  IonItem,
  IonLabel,
  IonText,
} from '@ionic/angular/standalone';
import { AuthService } from '../../../core/services/auth.service';

@Component({
  selector: 'app-register',
  templateUrl: './register.page.html',
  styleUrls: ['./register.page.scss'],
  imports: [
    FormsModule,
    RouterLink,
    IonButton,
    IonCard,
    IonCardContent,
    IonCardHeader,
    IonCardTitle,
    IonContent,
    IonInput,
    IonItem,
    IonLabel,
    IonText,
  ],
})
export class RegisterPage {
  email = '';
  password = '';
  confirmPassword = '';
  loading = false;
  errorMessage = '';
  successMessage = '';

  constructor(
    private readonly authService: AuthService,
    private readonly router: Router,
  ) {}

  async submit(): Promise<void> {
    this.errorMessage = '';
    this.successMessage = '';

    if (!this.email.trim() || !this.password.trim()) {
      this.errorMessage = 'Ingresa correo y contrasena';
      return;
    }

    if (this.password.length < 6) {
      this.errorMessage = 'La contrasena debe tener al menos 6 caracteres';
      return;
    }

    if (this.password !== this.confirmPassword) {
      this.errorMessage = 'Las contrasenas no coinciden';
      return;
    }

    this.loading = true;
    const { data, error } = await this.authService.signUp({
      email: this.email.trim(),
      password: this.password,
    });
    this.loading = false;

    if (error) {
      this.errorMessage = error.message;
      return;
    }

    if (!data.session) {
      this.successMessage =
        'Cuenta creada. Revisa tu correo para confirmar y luego inicia sesion.';
      return;
    }

    await this.router.navigate(['/tabs/lists'], { replaceUrl: true });
  }
}
