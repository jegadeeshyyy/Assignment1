
import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';
import { App } from './app/app';
import { provideRouter } from '@angular/router';
import { routes } from './app/app.routes';
import { provideHttpClient, withFetch } from '@angular/common/http';
import { UserService } from './app/services/userService';

bootstrapApplication(App, {
  ...appConfig,
  providers: [
    UserService,
    ...(appConfig.providers ?? []),
    provideRouter(routes),
    provideHttpClient(withFetch())

  ]
});
 