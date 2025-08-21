// src/app/app.routes.ts
import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', redirectTo: '/home', pathMatch: 'full' },

  { path: 'home',
    loadComponent: () => import('./features/home/home').then(m => m.Home),
    title: 'Home - Gestor de Usuarios'
  },

  { path: 'users',
    loadComponent: () => import('./features/user-list/user-list').then(m => m.UserList),
    title: 'Usuarios - Gestor de Usuarios'
  },

  { path: 'users/:id',
    loadComponent: () => import('./features/user-detail/user-detail').then(m => m.UserDetail),
    title: 'Detalle Usuario - Gestor de Usuarios',
    children: [
      {
        path: 'edit',
        loadComponent: () => import('./features/add-user/add-user').then(m => m.AddUser),
        title: 'Editar Usuario - Gestor de Usuarios'
      }
    ]
  },

  { path: 'add-user',
    loadComponent: () => import('./features/add-user/add-user').then(m => m.AddUser),
    title: 'Añadir Usuario - Gestor de Usuarios'
  },

  { path: '**', redirectTo: '/home' }
];
