import { Component, OnInit, OnDestroy, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterOutlet, RouterLink, RouterLinkActive } from '@angular/router';
import { MsalService, MsalBroadcastService } from '@azure/msal-angular';
import { InteractionStatus } from '@azure/msal-browser';
import { Subject } from 'rxjs';
import { filter, takeUntil } from 'rxjs/operators';
import { RoleService } from './core/services/role.service';
import { loginRequest } from './auth/auth-config';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, RouterOutlet, RouterLink, RouterLinkActive],
  templateUrl: './app.component.html',
})
export class AppComponent implements OnInit, OnDestroy {
  private readonly destroying$ = new Subject<void>();
  isLoggedIn = false;

  private msalService = inject(MsalService);
  private msalBroadcastService = inject(MsalBroadcastService);
  roleService = inject(RoleService);

  ngOnInit(): void {
    this.msalBroadcastService.inProgress$
      .pipe(
        filter((status: InteractionStatus) => status === InteractionStatus.None),
        takeUntil(this.destroying$)
      )
      .subscribe(() => {
        this.setActiveAccount();
        if (this.isLoggedIn) {
          this.cargarRoles();
        }
      });
  }

  private setActiveAccount(): void {
    const accounts = this.msalService.instance.getAllAccounts();
    if (accounts.length > 0 && !this.msalService.instance.getActiveAccount()) {
      this.msalService.instance.setActiveAccount(accounts[0]);
    }
    this.isLoggedIn = this.msalService.instance.getActiveAccount() != null;
  }

  /**
   * Pide el Access Token para la API (audiencia = BarrioDigital-API) y
   * extrae de ahí el claim "roles" — el ID Token no lo trae (ver RoleService).
   */
  private cargarRoles(): void {
    const account = this.msalService.instance.getActiveAccount();
    if (!account) return;

    this.msalService.instance
      .acquireTokenSilent({ ...loginRequest, account })
      .then((result) => this.roleService.setRolesFromAccessToken(result.accessToken))
      .catch((err) => console.error('No se pudo obtener el access token para leer roles', err));
  }

  login(): void {
    this.msalService.loginRedirect();
  }

  logout(): void {
    this.msalService.logoutRedirect({ postLogoutRedirectUri: '/' });
  }

  ngOnDestroy(): void {
    this.destroying$.next();
    this.destroying$.complete();
  }
}
