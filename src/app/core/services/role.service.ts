import { Injectable } from '@angular/core';
import { MsalService } from '@azure/msal-angular';
import { BehaviorSubject } from 'rxjs';

/**
 * IMPORTANTE: los App Roles (Admin, Operador, Cliente, Auditor) están
 * definidos y asignados en la App Registration "BarrioDigital-API", no en
 * "BarrioDigital-SPA". Por eso el ID Token (audiencia = SPA) NO trae el
 * claim "roles" — solo lo trae el Access Token pedido para el scope de la
 * API (audiencia = BarrioDigital-API). Este servicio decodifica ESE token.
 */
@Injectable({ providedIn: 'root' })
export class RoleService {
  private rolesSubject = new BehaviorSubject<string[]>([]);
  roles$ = this.rolesSubject.asObservable();

  constructor(private msalService: MsalService) {}

  /** Llamado desde AppComponent tras el login, con el access token de la API. */
  setRolesFromAccessToken(accessToken: string): void {
    const claims = this.decodeJwt(accessToken);
    const roles = (claims?.['roles'] as string[]) ?? [];
    this.rolesSubject.next(roles);
  }

  private decodeJwt(token: string): Record<string, unknown> | null {
    try {
      const payload = token.split('.')[1];
      const decoded = atob(payload.replace(/-/g, '+').replace(/_/g, '/'));
      return JSON.parse(decoded);
    } catch {
      return null;
    }
  }

  getRoles(): string[] {
    return this.rolesSubject.value;
  }

  hasRole(role: string): boolean {
    return this.getRoles().includes(role);
  }

  hasAnyRole(roles: string[]): boolean {
    const mine = this.getRoles();
    return roles.some((r) => mine.includes(r));
  }

  getUsername(): string {
    const account = this.msalService.instance.getActiveAccount();
    return account?.username ?? '';
  }

  getDisplayName(): string {
    const account = this.msalService.instance.getActiveAccount();
    return account?.name ?? this.getUsername();
  }
}
