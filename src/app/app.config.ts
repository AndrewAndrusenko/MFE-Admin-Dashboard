import {
  ApplicationConfig,
  inject,
  provideAppInitializer,
  provideZonelessChangeDetection,
} from '@angular/core';
import { provideRouter } from '@angular/router';
import { appRoutes } from './app.routes';
import { provideHttpClient, withInterceptors } from '@angular/common/http';
import { provideIndexedDb } from 'ngx-indexed-db';

import { provideState, provideStore, Store } from '@ngrx/store';
import { Actions, ofType, provideEffects } from '@ngrx/effects';
import { provideStoreDevtools } from '@ngrx/store-devtools';

import { take, zip } from 'rxjs';
import { production } from '../environments/environments';
export const appConfig: ApplicationConfig = {
  providers: [
    provideZonelessChangeDetection(),
    provideRouter(appRoutes),

/*     provideAppInitializer(() => {
      const configService = inject(ConfigService);
      const store = inject(Store);
      const action$ = inject(Actions);
      store.dispatch(coreActions.storageGetUserData())
      
      const appInit$ =  zip([
        configService.loadConfigData(),
        action$.pipe(ofType(coreActions.storageGetUserDataSuccess,coreActions.storageGetUserDataFailure))
      ])
      .pipe(take(1));

      return appInit$;
    }), */

    provideStoreDevtools({
      maxAge: 25,
      logOnly: production,
      autoPause: true,
      trace: false,
      traceLimit: 75
    })
  ],
};