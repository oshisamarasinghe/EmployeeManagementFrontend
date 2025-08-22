import {Routes} from '@angular/router';
import {App} from './app';

export const routes: Routes = [
  {
    path: '',
    pathMatch: "full",
    component: App
  },
  {
    path: 'employees',
    pathMatch: "full",
    loadComponent: () => {
      return import('./pages/employees/employees').then((m) => m.Employees)
    }
  }
];
