import { Routes } from '@angular/router';
import { Layout } from './layout/layout/layout';
import { Bills } from './features/bills/bills';
import { Login } from './features/login/login';
import { authGuard } from './core/auth.guard';

export const routes: Routes = [
  { path: 'login', component: Login },
  {
    path: '',
    component: Layout,
    canActivate: [authGuard],
    children: [
      { path: 'gastos', component: Bills },
      { path: '', redirectTo: 'gastos', pathMatch: 'full' },
    ],
  },
  { path: '**', redirectTo: 'login' },
];
