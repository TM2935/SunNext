import { Routes } from '@angular/router';
import { loginGuard } from '@shared';
import { AccountPage, HomePage, LoginPage } from './pages/pages';

export const routes: Routes = [
  { path: '', component: HomePage },
  { path: 'login', component: LoginPage },
  { path: 'account', component: AccountPage, canActivate: [loginGuard] },
  { path: '**', redirectTo: '' },
];
