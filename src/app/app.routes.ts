import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: 'home',
    loadComponent: () =>
      import('./home/home.page').then(m => m.HomePage)
  },
  {
    path: 'inicio',
    loadComponent: () =>
      import('./components/inicio/inicio.component')
        .then(m => m.InicioComponent)
  },
  {
    path: 'productos',
    loadComponent: () =>
      import('./components/productos/productos.component')
        .then(m => m.ProductosComponent)
  },
  {
    path: 'pedidos',
    loadComponent: () =>
      import('./components/pedidos/pedidos.component')
        .then(m => m.PedidosComponent)
  },
  {
    path: 'repartos',
    loadComponent: () =>
      import('./components/repartos/repartos.component')
        .then(m => m.RepartosComponent)
  },
  {
    path: 'albaran',
    loadComponent: () =>
      import('./components/albaran/albaran.component')
        .then(m => m.AlbaranComponent)
  },
  {
    path: '',
    redirectTo: 'home',
    pathMatch: 'full'
  },
  {
    path: '**',
    redirectTo: 'home'
  }
];