import { Routes } from '@angular/router';
import { permissionGuard } from './guards/permission.guard';
import { PoliciesComponent } from './pages/policies.component';
import { AccessDeniedComponent } from './pages/access-denied.component';

export const routes: Routes = [
  {
    path: 'policies',
    component: PoliciesComponent,
    canActivate: [permissionGuard('reinsurance.facultative.read')],
  },
  { path: 'access-denied', component: AccessDeniedComponent },
  { path: '**', redirectTo: 'policies' },
];
