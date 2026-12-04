import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ApiService } from '../core/services/api.service';
import { Kpis } from '../shared/models';

@Component({
  selector: 'app-reports',
  standalone: true,
  imports: [CommonModule],
  template: `
    <h2>Reportería</h2>
    <p *ngIf="error" style="color:red">{{ error }}</p>

    <div class="card" *ngIf="kpis">
      <p>Trámites por hora (últimas 24h): <strong>{{ kpis.tramitesPorHora }}</strong></p>
      <p>Tiempo de resolución promedio: <strong>{{ kpis.tiempoResolucionPromedioHoras | number:'1.0-1' }} hrs</strong></p>
      <h4>Estados activos</h4>
      <ul>
        <li *ngFor="let e of estadosKeys()">{{ e }}: {{ kpis.estadosActivos[e] }}</li>
      </ul>
    </div>
    <p *ngIf="!kpis && !error">Cargando KPIs...</p>
  `,
})
export class ReportsComponent implements OnInit {
  private api = inject(ApiService);
  kpis: Kpis | null = null;
  error = '';

  ngOnInit(): void {
    this.api.get<Kpis>('/api/report/kpis?range=last24h').subscribe({
      next: (data) => (this.kpis = data),
      error: (err) => (this.error = `Error al cargar KPIs (${err.status}): ${err.error?.error ?? err.message}`),
    });
  }

  estadosKeys(): string[] {
    return this.kpis ? Object.keys(this.kpis.estadosActivos) : [];
  }
}
