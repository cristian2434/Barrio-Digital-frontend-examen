import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { RoleService } from '../core/services/role.service';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <h2>Dashboard</h2>
    <div class="card">
      <p>Hola, <strong>{{ roleService.getDisplayName() }}</strong>.</p>
      <p>Roles asignados: <strong>{{ roleService.getRoles().join(', ') || 'Sin rol asignado' }}</strong></p>
    </div>

    <div class="card" *ngIf="roleService.hasRole('Admin')">
      Vista Admin: revisa <a routerLink="/reports">Reportería</a> para los KPIs comunales.
    </div>
    <div class="card" *ngIf="roleService.hasRole('Operador')">
      Vista Funcionario: revisa <a routerLink="/requests">Trámites</a> para admitir solicitudes pendientes.
    </div>
    <div class="card" *ngIf="roleService.hasRole('Cliente')">
      Vista Vecino: revisa <a routerLink="/requests">Mis trámites</a> para ver el estado de tus solicitudes.
    </div>
    <div class="card" *ngIf="roleService.hasRole('Auditor')">
      Vista Auditor: revisa <a routerLink="/audit">Auditoría</a> para el timeline de eventos.
    </div>
  `,
})
export class DashboardComponent {
  roleService = inject(RoleService);
}
