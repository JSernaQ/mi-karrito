import { Routes } from '@angular/router';

export const shoppingListsRoutes: Routes = [
  {
    path: 'new',
    loadComponent: () =>
      import('./list-form/list-form.page').then((m) => m.ListFormPage),
  },
  {
    path: ':id/edit',
    loadComponent: () =>
      import('./list-form/list-form.page').then((m) => m.ListFormPage),
  },
  {
    path: ':id',
    loadComponent: () =>
      import('./list-detail/list-detail.page').then((m) => m.ListDetailPage),
  },
  {
    path: '',
    pathMatch: 'full',
    loadComponent: () =>
      import('./lists/lists.page').then((m) => m.ListsPage),
  },
];
