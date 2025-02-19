import { Component } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { AuthService } from 'src/app/core/services/auth.service';
import { UsersService } from 'src/app/core/services/users.service';
import { switchMap } from 'rxjs/operators';
import { Api } from 'src/app/environments/environment';
import { ProfileService } from 'src/app/core/services/profile.service';
import { MensajeService } from 'src/app/core/services/mensaje.service';
import { ToastService } from 'src/app/core/services/toast.service';
@Component({
  selector: 'app-mi-perfil',
  templateUrl: './mi-perfil.component.html',
  styleUrls: ['./mi-perfil.component.scss']
})
export class MiPerfilComponent {

  showCurrentImage: boolean = true;

  selectedImage: File;

  selectedImageUrl: string | ArrayBuffer;


  public user;

  constructor(private route: ActivatedRoute, 
              private authService: AuthService, 
              private users: UsersService, 
              private router: Router, 
              private profileService: ProfileService,
              private mensajeService: MensajeService,
              private toastService: ToastService
              ) {}


  ngOnInit() {
    this.route.params.subscribe(params => {
      const userId = params['id'];

      this.credenciales(userId);
    });
  }


  getProfileImageUrl(): string {
    return this.user && this.user.imagen_perfil_url 
        ? Api.api + this.user.imagen_perfil_url 
        : 'https://i.ytimg.com/vi/gKcChpK34tk/maxresdefault.jpg';
}

onImageSelected(event: any): void {
  this.selectedImage = event.target.files[0]; // Guarda el archivo seleccionado

  if (this.selectedImage) {
    this.showCurrentImage = false; // Cambia a la vista de la imagen seleccionada

    const reader = new FileReader();
    reader.onload = e => {
      this.selectedImageUrl = reader.result as string; // Asigna la URL de la imagen seleccionada
    };
    reader.readAsDataURL(this.selectedImage);
  }
}


  // onImageSelected(event: any): void {
  //   this.selectedImage = event.target.files[0]; // Guarda el archivo seleccionado
  
  //   if (this.selectedImage) {
  //     const reader = new FileReader();
  //     reader.onload = e => this.selectedImageUrl = reader.result;
  //     reader.readAsDataURL(this.selectedImage);
  //   }
  // }

//   uploadImage(event: Event): void {
//   event.preventDefault();

//   const formData = new FormData();
//   formData.append('imagen_perfil', this.selectedImage, this.selectedImage.name);
//   formData.append('userId', this.user._id);
//   this.users.actualizarPerfil(this.user._id, this.user, formData).subscribe({
//       next: ({ user }) => { // Desestructura directamente la respuesta aquí
//           this.user.imagen_perfil_url = user.imagen_perfil_url; // Usa la URL directamente desde la respuesta
//           this.profileService.setUserProfileImage(user.imagen_perfil_url);
//       },
//       error: error => {
//           console.error('Error subiendo la imagen de perfil', error);
//       }
//   });
// }

uploadImage(event: Event): void {
  event.preventDefault();

  const formData = new FormData();
  formData.append('imagen_perfil', this.selectedImage, this.selectedImage.name);
  formData.append('userId', this.user._id);

  this.users.actualizarPerfil(this.user._id, this.user, formData).subscribe({
    next: ({ user }) => {
      this.user.imagen_perfil_url = user.imagen_perfil_url;
      this.profileService.setUserProfileImage(user.imagen_perfil_url);
      this.showCurrentImage = true; // Cambia de nuevo a la vista de la imagen actual
      this.mensajeService.showExito('La imagen de perfil se ha actualizado con éxito');
      this.toastService.showInfo('La imagen de perfil se ha actualizado con éxito ✔');
    },
    error: error => {
      console.error('Error subiendo la imagen de perfil', error);
    }
  });
}


  private credenciales(userId: string): void {
    this.authService.getUserRole().pipe(
      switchMap(data => {
        return this.users.getById(data.user._id);
      })
    ).subscribe({
      next: user => {
        this.user = user;
        if (this.user._id != userId) {
          this.router.navigate(['/mi-perfil', this.user._id]);
        }
      },
      error: error => {
        console.error('Error obteniendo información del usuario', error);
      }
    });
}

}