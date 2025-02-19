import { Component } from '@angular/core';
import { ViewEncapsulation } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { AuthService } from 'src/app/core/services/auth.service';
import { RolesService } from 'src/app/core/services/roles.service';
import { RoleModel } from 'src/app/shared/models/role.model';
import { Router } from '@angular/router';
import Swal from 'sweetalert2';


@Component({
  selector: 'app-sign-up',
  templateUrl: './sign-up.component.html',
  styleUrls: ['./sign-up.component.scss']
})
export class SignUpComponent {
  registroForm: FormGroup;
  passwordVisible: boolean = false;
  confirmPasswordVisible: boolean = false;
  defaultRole: RoleModel;  

  
  constructor(
    private fb: FormBuilder,
    private roleService: RolesService,
    private authService: AuthService,
    private router: Router,
    ) {
    this.createForm();
    this.fetchDefaultRole();
    
  }

  fetchDefaultRole() {
    this.roleService.getDefaultRole().subscribe({
      next: (role: RoleModel) => {
        this.defaultRole = role;
      },
      error: (error) => {
        console.error("Hubo un error al obtener el rol por defecto: ", error);
      }
    });
  
  }  

  createForm() {
    this.registroForm = this.fb.group({
      names: ['', Validators.required],
      surname: ['', Validators.required],
      identification: ['', Validators.required],
      docType: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(8)]],
      confirmPassword: ['', [Validators.required, Validators.minLength(8)]]
    }, {validators: this.passwordMatchValidator});
}


  passwordMatchValidator(g: FormGroup) {
    return g.get('password').value === g.get('confirmPassword').value
        ? null : {'mismatch': true};
 }
 
 onSubmit() {

  if (this.registroForm.valid) {

      const newUser: User = this.getFormData();

      this.authService.signUp(newUser).subscribe({

        next: (response) => {

          this.showSuccessAlert();

        },

        error: (err) => {

          if (err.toString().includes('409')) 

          {
            
            this.showWarningAlert('El usuario ya está registrado, valida tu informacion');

          } 
          
          else 

          {

            this.showGeneralError();

          }

        }

      });

      } else {    

      this.showWarningAlert('Por favor, completa todos los campos correctamente antes de enviar.');
  }
}


showSuccessAlert() {

  this.registroForm.reset();

  Swal.fire({

    icon: 'success',

    title: '¡Éxito!',

    text: 'Usuario registrado con éxito : ' +
        'deberá esperar autorización del administrador para poder iniciar sesión.',

      }).then((result) => {
        if (result.isConfirmed) {
          this.router.navigate(['/login/sign-in']);          
        }
      });
}


showWarningAlert(mensaje: string) {
  Swal.fire({
    icon: 'warning',
    title: 'Atención',
    text: mensaje
  });
}

goToLogin() {
  this.router.navigate(['/login/sign-in']);
}


showGeneralError() {
  Swal.fire({

    icon: 'error',

    title: 'Oops...!',

    text: 'No se pudo realizar la acción de registrar el usuario.'

  });
}


  togglePasswordVisibility() {
    this.passwordVisible = !this.passwordVisible;
  }
  
  toggleConfirmPasswordVisibility() {
    this.confirmPasswordVisible = !this.confirmPasswordVisible;
  }

  getFormData(): User {

    return {

      docType: this.registroForm.get('docType').value,

      identification: this.registroForm.get('identification').value,

      role: this.defaultRole._id,

      profile: {

        names: this.capitalizeFirstLetterOfEachWord(this.registroForm.get('names').value),

        surname: this.capitalizeFirstLetterOfEachWord(this.registroForm.get('surname').value),

      },

      email: (this.registroForm.get('email').value).toLowerCase(),
      
      password: this.registroForm.get('password').value
    };
  }

// Función para convertir la primera letra de cada palabra a mayúscula
capitalizeFirstLetterOfEachWord(str: string): string {

  return str.split(' ').map(word => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase()).join(' ');

}  
    
}

interface User {  
  docType: string;
  identification: number;
  role: string;
  profile: Profile;  
  email: string;
  password: string;  
}


interface Profile{
  names: string;
  surname: string;
}

