import { provideHttpClient, withInterceptors } from '@angular/common/http';
import { ApplicationConfig, ErrorHandler, importProvidersFrom } from '@angular/core';
import { provideRouter } from '@angular/router';
import { APOLLO_OPTIONS, ApolloModule } from 'apollo-angular';
import { HttpLink } from 'apollo-angular/http';
import { InMemoryCache } from '@apollo/client/core';
import { NgxsModule } from '@ngxs/store';
import { NgxsRouterPluginModule } from '@ngxs/router-plugin';

import { environment } from '@app/environments';
import { AuthState } from '@app/data-access/auth';
import { ProductState } from '@app/data-access/product';
import {
  apiInterceptor,
  authTokenInterceptor,
  customHeaderInterceptor,
  errorInterceptor,
  GlobalErrorHandler,
  spinnerInterceptor,
} from '@app/shared';

import { appRoutes } from './app.routes';

export const appConfig: ApplicationConfig = {
  providers: [
    provideRouter(appRoutes),
    provideHttpClient(
      withInterceptors([
        apiInterceptor,
        authTokenInterceptor,
        customHeaderInterceptor,
        errorInterceptor,
        spinnerInterceptor,
      ]),
    ),
    importProvidersFrom(
      ApolloModule,
      NgxsModule.forRoot([AuthState, ProductState]),
      NgxsRouterPluginModule.forRoot(),
    ),
    {
      provide: APOLLO_OPTIONS,
      useFactory: (httpLink: HttpLink) => ({
        cache: new InMemoryCache(),
        link: httpLink.create({ uri: environment.graphqlUrl }),
      }),
      deps: [HttpLink],
    },
    { provide: ErrorHandler, useClass: GlobalErrorHandler },
  ],
};
