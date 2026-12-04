export type EstadoTramite =
  | 'INGRESADO'
  | 'ADMITIDO'
  | 'EN_GESTION'
  | 'EN_TERRENO'
  | 'RESUELTO'
  | 'RECHAZADO';

export interface Tramite {
  id: number;
  tipoTramiteId: number;
  vecinoUsername: string;
  descripcion: string;
  estado: EstadoTramite;
  fechaCreacion: string;
  fechaActualizacion?: string;
  funcionarioAsignado?: string;
}

export interface TipoTramite {
  id: number;
  nombre: string;
  requisitos: string;
  cupoDiarioTotal: number;
  cupoDiarioDisponible: number;
}

export interface EventoAuditoria {
  id: number;
  tramiteId: number;
  usuario: string;
  accion: string;
  fecha: string;
  detalle: string;
}

export interface Kpis {
  tramitesPorHora: number;
  tiempoResolucionPromedioHoras: number;
  estadosActivos: Record<string, number>;
}
