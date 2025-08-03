import { bootstrapApplication } from '@angular/platform-browser';
import { AppComponent } from './app/app.component';
import { provideRouter } from '@angular/router';
import { provideHttpClient } from '@angular/common/http';
import { provideAuth, OidcSecurityService } from 'angular-auth-oidc-client';
import { routes } from './app/app.routes';

bootstrapApplication(AppComponent, {
  providers: [
    provideRouter(routes),
    provideHttpClient(),
    provideAuth({
      config: {
  authority: 'https://login.microsoftonline.com/d0856b16-8ed2-4aab-9459-3021f60e51f1/v2.0',
  redirectUrl: 'http://localhost:4200',
  postLogoutRedirectUri: 'http://localhost:4200',
  clientId: '7ccae6b3-c6b1-487a-899c-fea6fea5bff4',
  scope: 'openid profile email https://graph.microsoft.com/User.Read',
  responseType: 'code',
  useRefreshToken: false,
}

    }),
  ],
}).then(appRef => {
  const oidc = appRef.injector.get(OidcSecurityService);
  oidc.checkAuth().subscribe(result => {
    console.log('CheckAuth result:', result);
  });
});
