import { Routes } from '@angular/router';
import { provideState } from '@ngrx/store';
import { provideEffects } from '@ngrx/effects';
import {
  tokenFeature,
  usersDataFeature,
} from './features/admin-dashboard/ngrx/admin.reducer';
import * as adminUsersEffects from './features/admin-dashboard/ngrx/admin-users.effects';
import * as adminTokensEffects from './features/admin-dashboard/ngrx/admin-tokens.effects';
import { ConfigService } from '@core/services/config.service';
import { SnacksService } from '@shared/snacks.service';
import { inject } from '@angular/core';
import { AdminDataAPIService } from './features/admin-dashboard/data-access/admin-data-api.service';
export const appRoutes: Routes = [
  {
    path: '',
    providers: [
      ConfigService,
      SnacksService,
      AdminDataAPIService,
      provideState(usersDataFeature),
      provideState(tokenFeature),
      provideEffects(adminUsersEffects, adminTokensEffects),
    ],
    resolve: {
      configLoading: () => inject(ConfigService).loadConfigData(),
    },
    children: [
      {
        path: '',
        loadComponent: () =>
          import('./features/admin-dashboard/admin-dashboard.component').then(
            (c) => c.AdminDashboardComponent,
          ),
      },
    ],
  },
];
