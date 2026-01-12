import { Routes } from '@angular/router';
import { App } from './app';

export const routes: Routes = [
  { path: '', redirectTo: 'consulta', pathMatch: 'full' },
  // { path: '', component: App },
  { path: 'cadastro', loadComponent: () => import('./components/cadastro/cadastro').then(c => c.Cadastro) },
  { path: 'consulta', loadComponent: () => import('./components/consulta/consulta').then(c => c.Consulta) },
  { path: 'tasks', loadComponent: () => import('./components/consulta/consulta').then(c => c.Consulta) },
];
