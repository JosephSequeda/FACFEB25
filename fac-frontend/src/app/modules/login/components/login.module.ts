import { NgModule } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';


import { SignInComponent } from './sign-in/sign-in.component';
import { SignUpComponent } from './sign-up/sign-up.component';
import {LoginRoutingModule, routedComponents} from './login-routing.module';


@NgModule({
  declarations: [
    ...routedComponents,
    SignInComponent,
    SignUpComponent
  ],
  imports: [
    LoginRoutingModule,
    FormsModule,
    ReactiveFormsModule,
    CommonModule,
  ],  
  providers: [],
})
export class LoginModule { }
