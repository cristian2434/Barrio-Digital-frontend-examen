import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ApiService } from '../core/services/api.service';
import { TipoTramite } from '../shared/models';

@Component({
  selector: 'app-catalog',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './catalog.component.html',
})
export class CatalogComponent implements OnInit {
  private api = inject(ApiService);

  tipos: TipoTramite[] = [];
  error = '';

  nuevoNombre = '';
  nuevoRequisitos = '';
  nuevoCupo = 10;

  ngOnInit(): void {
    this.cargar();
  }

  cargar(): void {
    this.api.get<TipoTramite[]>('/api/catalog/procedures').subscribe({
      next: (data) => (this.tipos = data),
      error: (err) => (this.error = `Error al cargar catálogo (${err.status}): ${err.error?.error ?? err.message}`),
    });
  }

  crear(): void {
    if (!this.nuevoNombre.trim()) return;
    this.api
      .post<TipoTramite>('/api/catalog/procedures', {
        nombre: this.nuevoNombre,
        requisitos: this.nuevoRequisitos,
        cupoDiarioTotal: this.nuevoCupo,
      })
      .subscribe({
        next: () => {
          this.nuevoNombre = '';
          this.nuevoRequisitos = '';
          this.cargar();
        },
        error: (err) => (this.error = `Error al crear (${err.status}): ${err.error?.error ?? err.message}`),
      });
  }
}
