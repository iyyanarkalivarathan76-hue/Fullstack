import { Route } from '@angular/router';

import { authGuard } from '@app/shared';

export const appRoutes: Route[] = [
  {
    path: 'login',
    loadComponent: () =>
      import('./components/login/login.component').then(
        (m) => m.LoginComponent,
      ),
    title: 'Login',
  },
  {
    path: 'products',
    loadComponent: () =>
      import('@app/product-info').then((m) => m.ProductInfoListComponent),
    title: 'Products',
    canActivate: [authGuard],
  },
  {
    path: '',
    redirectTo: 'login',
    pathMatch: 'full',
  },
  {
    path: '**',
    redirectTo: 'login',
  },
];