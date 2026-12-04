# frontend-barriodigital

Frontend Angular 17 (standalone components) con MSAL para el sistema
BarrioDigital. Login corporativo con Azure AD, autorización por rol
(Admin, Operador, Cliente, Auditor), y consumo del backend a través del
API Gateway de AWS.

## Datos ya cargados (tenant BarrioDigital)
- Client ID (SPA): `1439f25c-975b-4730-a3dd-5e27c86677fb`
- Tenant ID: `9a0d23e4-2666-4368-8276-585af06c280c`
- Scope: `api://bc827a00-7a89-401e-9bb3-bb9636ffbb84/Tramites.ReadWrite`
- API Gateway: `https://1duopalkkj.execute-api.us-east-1.amazonaws.com/dev`

Todo esto está en `src/app/auth/auth-config.ts`. Si alguno de estos valores
cambia (por ejemplo, si recreas el tenant), actualízalo ahí.

## Instalar y correr
```bash
npm install
npm start
```
Abre `http://localhost:4200`.

## Flujo de prueba (para la demo del EP2)
1. Clic en **"Iniciar sesión con Microsoft"** → te redirige a Azure AD.
2. Ingresa con uno de los 4 usuarios de prueba (ej. `vecino.test@barriodigital.onmicrosoft.com`).
3. Verás el Dashboard con tu nombre y rol.
4. Abre DevTools → pestaña Network → entra a "Trámites" → verás la llamada
   `GET .../api/requests` con el header `Authorization: Bearer <JWT>` ya
   agregado automáticamente por el `MsalInterceptor`.
5. Prueba con distintos usuarios (Admin, Operador, Cliente, Auditor) para
   ver cómo cambia el menú y qué rutas están disponibles — eso es el
   `roleGuard` en acción.

## Estructura
```
src/app/
├── auth/            auth-config.ts (MSAL + datos de Azure AD)
├── core/
│   ├── guards/      role.guard.ts (autorización por rol)
│   └── services/    role.service.ts, api.service.ts
├── dashboard/        vista según rol
├── requests/         CRUD de trámites + cambio de estado
├── catalog/          CRUD de tipos de trámite (Admin/Operador)
├── reports/          KPIs (solo Admin)
├── audit/            timeline de eventos (solo lectura, Admin/Auditor)
└── shared/models.ts  interfaces TypeScript
```

## Notas importantes
- El login usa el flujo **Authorization Code con PKCE** (por defecto en
  `@azure/msal-browser` para SPAs, no requiere configurar nada extra).
- El `MsalInterceptor` solo adjunta el token en llamadas a URLs que
  coincidan con `protectedResources.barrioDigitalApi.endpoint` — si agregas
  un nuevo endpoint fuera de `/api/*`, revisa esa configuración.
- Cuando despliegues esto en tu EC2 (o cualquier otra URL), agrega esa
  nueva URL como Redirect URI en `BarrioDigital-SPA` (Azure Portal →
  Authentication) y actualiza `redirectUri` en `auth-config.ts`.
