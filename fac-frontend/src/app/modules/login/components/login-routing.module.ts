import {NgModule} from '@angular/core';
import {Routes, RouterModule} from '@angular/router';
import { LoginComponent } from './login.component';
import { SignInComponent } from './sign-in/sign-in.component';
import { SignUpComponent } from './sign-up/sign-up.component';
import { loginGuard } from 'src/app/core/guards/login.guard';

const routes: Routes = [
    {
        path: '',
        component: LoginComponent,

        children: [
            {
              path: 'sign-in',
              component: SignInComponent,
              canActivate: [loginGuard],
              data: { title: 'Iniciar Sesión' }
            },
            {
              path: 'sign-up',
              component: SignUpComponent,
              data: { title: '🚀 Registro Espacial! 🌌' }
            }
          ],
    }
];

@NgModule({
    imports: [RouterModule.forChild(routes)],
    exports: [RouterModule],
})

export class LoginRoutingModule {
}
export const routedComponents = [LoginComponent, SignInComponent,
    SignUpComponent];