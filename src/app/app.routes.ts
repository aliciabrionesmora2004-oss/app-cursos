import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: 'home',
    loadComponent: () => import('./home/home.page').then((m) => m.HomePage),
  },
  {
    path: '',
    redirectTo: 'home',
    pathMatch: 'full',
  },
  {
    path: 'registro-curso',
    loadComponent: () => import('./pages/registro-curso/registro-curso.page').then( m => m.RegistroCursoPage)
  },
];
