import { Routes } from '@angular/router';
import { MsalGuard } from '@azure/msal-angular';
import { roleGuard } from './core/guards/role.guard';

export const routes: Routes = [
  {
    path: 'dashboard',
    loadComponent: () =>
      import('./dashboard/dashboard.component').then((m) => m.DashboardComponent),
    canActivate: [MsalGuard],
  },
  {
    path: 'requests',
    loadComponent: () =>
      import('./requests/requests.component').then((m) => m.RequestsComponent),
    canActivate: [MsalGuard, roleGuard(['Admin', 'Operador', 'Cliente'])],
  },
  {
    path: 'catalog',
    loadComponent: () =>
      import('./catalog/catalog.component').then((m) => m.CatalogComponent),
    canActivate: [MsalGuard, roleGuard(['Admin', 'Operador'])],
  },
  {
    path: 'reports',
    loadComponent: () =>
      import('./reports/reports.component').then((m) => m.ReportsComponent),
    canActivate: [MsalGuard, roleGuard(['Admin'])],
  },
  {
    path: 'audit',
    loadComponent: () =>
      import('./audit/audit.component').then((m) => m.AuditComponent),
    canActivate: [MsalGuard, roleGuard(['Admin', 'Auditor'])],
  },
  { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
  { path: '**', redirectTo: 'dashboard' },
];
