import { ApplicationConfig, importProvidersFrom, provideBrowserGlobalErrorListeners, provideZoneChangeDetection } from '@angular/core';
import { provideRouter } from '@angular/router';

import { routes } from './app.routes';
import { FormsModule } from '@angular/forms';
import { provideHttpClient } from '@angular/common/http';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideZoneChangeDetection({ eventCoalescing: true }),
    // Configurar el sistema de rutas
    provideRouter(routes),
    // Habilitar el uso de formularios de angular
    importProvidersFrom(FormsModule),
    // Habilitar el uso de HttpClient para las peticiones HTTP
    provideHttpClient(),
  ]
};
