import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { AuthService } from 'src/app/core/services/auth.service';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { Router } from '@angular/router';
import Swal from 'sweetalert2';
import { ViewEncapsulation } from '@angular/core';

@Component({
  selector: 'app-sign-in',
  templateUrl: './sign-in.component.html',
  styleUrls: ['./sign-in.component.scss']  
})
export class SignInComponent {
  serverError: string | null = null;
  signInForm: FormGroup;
  public showPassword: boolean = false;

  constructor(
    private authService: AuthService, 
    private fb: FormBuilder,
    private router: Router
    
  ) {
    this.signInForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]]
    });
    
  }

  onSubmit() {
    const navigation = this.router.getCurrentNavigation();
    const state = navigation?.extras.state;
  
    if (state && state["reason"] === 'tokenExpired') {
        this.serverError = "Tu sesión ha expirado. Por favor, inicia sesión nuevamente.";
    }
  
    if (this.signInForm.valid) {
      const email = this.signInForm.value.email;
      const password = this.signInForm.value.password;
  
      this.authService.login(email, password).subscribe({
        next: (res) => {
          //console.log('Inicio de sesión exitoso', res);
          this.serverError = null;        
          this.router.navigate(['/dashboard']);  // Redirecciona aquí
        },
        error: (err) => {          
          
          if (err.toString().includes('400')) 

          {

            this.serverError = "Credenciales inválidas.";

            this.showWarningAlert("Credenciales inválidas.");

          }

          if (err.toString().includes('403')) 

          {

            this.serverError = "Cuenta no activa.";

            this.showWarningAlert("Cuenta no activa.");

          }    
          
          if (err.toString().includes('404')) 

          {

            this.serverError = "Usuario no encontrado.";

            this.showGeneralError("Usuario no encontrado.");

          }            
        
          if (err.toString().includes('Unknown Error')) 

          {

            this.serverError = 'Error inesperado al intentar iniciar sesión.';

            this.showGeneralError("Error inesperado al intentar iniciar sesión.");

          }           
            
          
        },
        complete: () => console.log('completed')
      });
    }
  }
  

  showWarningAlert(mensaje: string) {
    Swal.fire({
      icon: 'warning',
      title: 'Atención',
      text: mensaje
    });
  }

  showGeneralError(mensaje: string) {
    Swal.fire({
  
      icon: 'error',
  
      title: 'Oops...!',
  
      text: mensaje
  
    });
  }


  hasError(controlName: string, errorName: string): boolean {
    const control = this.signInForm.get(controlName);
    return control ? (control.hasError(errorName) && control.touched) : false;
  }

}