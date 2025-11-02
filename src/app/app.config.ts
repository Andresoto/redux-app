import { ApplicationConfig, provideBrowserGlobalErrorListeners, provideZonelessChangeDetection, isDevMode } from '@angular/core';
import { provideRouter } from '@angular/router';
import { provideStore } from '@ngrx/store';
import { provideStoreDevtools } from '@ngrx/store-devtools';

import { routes } from './app.routes';
import { contadorReducer } from './contador/contador.reducer';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideZonelessChangeDetection(),
    provideRouter(routes),
    provideStore({ contador: contadorReducer }),
    provideStoreDevtools({
      maxAge: 25, // Retiene los últimos 25 estados
      logOnly: !isDevMode(), // Restringe la extensión a modo log-only en producción
      autoPause: true, // Pausa la grabación de acciones y mutaciones de estado cuando la extensión de ventana no está enfocada
      trace: false, //  Si se establece en true, incluirá el stack trace para cada acción despachada, para facilitar el debugging.
      traceLimit: 75, // máximo de stack trace frames a almacenar (en caso de que trace esté habilitado)
      connectInZone: false // IMPORTANTE: False para aplicaciones zoneless
    })
  ]
};
