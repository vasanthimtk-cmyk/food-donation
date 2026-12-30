import { Routes } from '@angular/router';
import { Login } from './auth/login/login';
import { Register } from './auth/register/register';
import { Donor } from './dashboard/donor/donor';
import { Ngo } from './dashboard/ngo/ngo';
import { Admin } from './dashboard/admin/admin';
import { authGuard } from './core/guards/auth-guard';

export const routes: Routes = [

  { path: '', component: Login },
  { path: 'register', component: Register },

  {
    path: 'donor',
    component: Donor,
    canActivate: [authGuard],
    data: { roles: ['donor'] }
  },
  {
    path: 'ngo',
    component: Ngo,
    canActivate: [authGuard],
    data: { roles: ['ngo'] }
  },
  {
    path: 'admin',
    component: Admin,
    canActivate: [authGuard],
    data: { roles: ['admin'] }
  }
];