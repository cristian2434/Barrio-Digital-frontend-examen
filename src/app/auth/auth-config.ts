import { LogLevel, Configuration } from '@azure/msal-browser';

/**
 * Datos reales del tenant BarrioDigital (Azure AD / Entra ID).
 * Client ID: el de la App Registration "BarrioDigital-SPA" (el frontend).
 */
export const msalConfig: Configuration = {
  auth: {
    clientId: '1439f25c-975b-4730-a3dd-5e27c86677fb',
    authority: 'https://login.microsoftonline.com/9a0d23e4-2666-4368-8276-585af06c280c',
    redirectUri: 'http://localhost:4200',
    postLogoutRedirectUri: 'http://localhost:4200',
  },
  cache: {
    cacheLocation: 'sessionStorage',
    storeAuthStateInCookie: false,
  },
  system: {
    loggerOptions: {
      loggerCallback: (level: LogLevel, message: string) => {
        if (level <= LogLevel.Warning) {
          console.log(message);
        }
      },
    },
  },
};

/**
 * Recurso protegido: tu API a través del API Gateway.
 * Reemplaza apiGatewayUrl por la URL de invocación real cuando la tengas
 * a mano (https://1duopalkkj.execute-api.us-east-1.amazonaws.com/dev).
 */
const apiGatewayUrl = 'https://1duopalkkj.execute-api.us-east-1.amazonaws.com/dev';

export const protectedResources = {
  barrioDigitalApi: {
    endpoint: `${apiGatewayUrl}/api/*`,
    scopes: ['api://bc827a00-7a89-401e-9bb3-bb9636ffbb84/Tramites.ReadWrite'],
  },
};

export const apiConfig = {
  baseUrl: apiGatewayUrl,
};

/** Scopes que se piden en el login inicial. */
export const loginRequest = {
  scopes: [...protectedResources.barrioDigitalApi.scopes],
};
