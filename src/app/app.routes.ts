import { Routes } from '@angular/router';
import { authGuard } from './core/guards/auth.guard';

export const routes: Routes = [
  {
    path: 'auth',
    loadChildren: () =>
      import('./features/auth/auth.routes').then((m) => m.authRoutes),
  },
  {
    path: '',
    canActivate: [authGuard],
    loadChildren: () =>
      import('./features/tabs/tabs.routes').then((m) => m.tabsRoutes),
  },
  {
    path: '**',
    redirectTo: '/tabs/lists',
  },
];
