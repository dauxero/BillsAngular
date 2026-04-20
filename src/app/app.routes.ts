import { Routes } from '@angular/router';
import { Layout } from './layout/layout/layout';
import { Bills } from './features/bills/bills';

export const routes: Routes = [
  {
    path: '',
    component: Layout,
    children: [
      { path: 'gastos', component: Bills },
    ],
  },
];
