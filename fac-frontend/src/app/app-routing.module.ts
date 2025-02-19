import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { authGuard } from './core/guards/auth.guard';


const routes: Routes = [
  {
    path: '',
    redirectTo: 'home',
    pathMatch: 'full',
  },
  {
    path: 'home',
    loadChildren: () => import('./modules/home/components/home.module').then(m => m.HomeModule)
  },
  {
    path: 'login',
    loadChildren: () => import('./modules/login/components/login.module').then(m => m.LoginModule)
  },
  
  {
    path: 'dashboard',
    loadChildren: () => import('./modules/dashboard/components/dashboard.module').then(m => m.DashboardModule),
    canActivate: [authGuard]
  },
  { path: 'access-denied', 
    loadChildren: () => import('./pages/access-denied/access-denied.module').then(m => m.AccessDeniedModule), 
    data: { title: 'Acceso Denegado' }
  },

  { path: '404', 
    loadChildren: () => import('./pages/not-found/not-found.module').then(m => m.NotFoundModule),
    data: { title: 'Error 404' } 
  },
  
  { path: 'internal-error', 
  loadChildren: () => import('./pages/internal-server-error/internal-server-error.module').then(m => m.InternalServerErrorModule),
  data: { title: 'Error Interno' }
  },

  { path: 'session-expired', 
  loadChildren: () => import('./pages/session-expired/session-expired.module').then(m => m.SessionExpiredModule),
  data: { title: 'Su sesion ha finalizado' }
  },

  { path: '**', redirectTo: '404' }  // Asegúrate de que esta sea la última línea en tus rutas
  
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
