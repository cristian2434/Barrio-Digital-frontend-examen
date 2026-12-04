import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ApiService } from '../core/services/api.service';
import { RoleService } from '../core/services/role.service';
import { Tramite, EstadoTramite } from '../shared/models';

const SIGUIENTE_ESTADO: Partial<Record<EstadoTramite, EstadoTramite>> = {
  INGRESADO: 'ADMITIDO',
  ADMITIDO: 'EN_GESTION',
  EN_GESTION: 'EN_TERRENO',
  EN_TERRENO: 'RESUELTO',
};

@Component({
  selector: 'app-requests',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './requests.component.html',
})
export class RequestsComponent implements OnInit {
  private api = inject(ApiService);
  roleService = inject(RoleService);

  tramites: Tramite[] = [];
  cargando = false;
  error = '';

  nuevoTipoTramiteId = 1;
  nuevaDescripcion = '';

  ngOnInit(): void {
    this.cargar();
  }

  cargar(): void {
    this.cargando = true;
    this.error = '';
    this.api.get<Tramite[]>('/api/requests').subscribe({
      next: (data) => {
        this.tramites = data;
        this.cargando = false;
      },
      error: (err) => {
        this.error = `Error al cargar trámites (${err.status}): ${err.error?.error ?? err.message}`;
        this.cargando = false;
      },
    });
  }

  crear(): void {
    if (!this.nuevaDescripcion.trim()) return;
    this.api
      .post<Tramite>('/api/requests', {
        tipoTramiteId: this.nuevoTipoTramiteId,
        descripcion: this.nuevaDescripcion,
      })
      .subscribe({
        next: () => {
          this.nuevaDescripcion = '';
          this.cargar();
        },
        error: (err) => (this.error = `Error al crear (${err.status}): ${err.error?.error ?? err.message}`),
      });
  }

  siguienteEstado(t: Tramite): EstadoTramite | null {
    return SIGUIENTE_ESTADO[t.estado] ?? null;
  }

  avanzarEstado(t: Tramite): void {
    const siguiente = this.siguienteEstado(t);
    if (!siguiente) return;
    this.api.put<Tramite>(`/api/requests/${t.id}/status`, { status: siguiente }).subscribe({
      next: () => this.cargar(),
      error: (err) => (this.error = `Error al cambiar estado (${err.status}): ${err.error?.error ?? err.message}`),
    });
  }

  rechazar(t: Tramite): void {
    this.api.put<Tramite>(`/api/requests/${t.id}/status`, { status: 'RECHAZADO' }).subscribe({
      next: () => this.cargar(),
      error: (err) => (this.error = `Error al rechazar (${err.status}): ${err.error?.error ?? err.message}`),
    });
  }

  puedeGestionar(): boolean {
    return this.roleService.hasAnyRole(['Admin', 'Operador']);
  }
}
