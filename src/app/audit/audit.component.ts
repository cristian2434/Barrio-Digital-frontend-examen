import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ApiService } from '../core/services/api.service';
import { EventoAuditoria } from '../shared/models';

@Component({
  selector: 'app-audit',
  standalone: true,
  imports: [CommonModule],
  template: `
    <h2>Auditoría</h2>
    <p style="font-size:13px;color:#666">Vista de solo lectura — timeline de eventos del trámite.</p>
    <p *ngIf="error" style="color:red">{{ error }}</p>

    <div class="card" *ngFor="let e of eventos">
      <strong>Trámite #{{ e.tramiteId }}</strong> — {{ e.accion }}
      <div style="font-size:12px;color:#666">
        {{ e.usuario }} · {{ e.fecha | date:'short' }}
      </div>
      <div *ngIf="e.detalle">{{ e.detalle }}</div>
    </div>

    <p *ngIf="eventos.length === 0 && !error">No hay eventos registrados todavía.</p>
  `,
})
export class AuditComponent implements OnInit {
  private api = inject(ApiService);
  eventos: EventoAuditoria[] = [];
  error = '';

  ngOnInit(): void {
    this.api.get<EventoAuditoria[]>('/api/audit').subscribe({
      next: (data) => (this.eventos = data),
      error: (err) => (this.error = `Error al cargar auditoría (${err.status}): ${err.error?.error ?? err.message}`),
    });
  }
}
