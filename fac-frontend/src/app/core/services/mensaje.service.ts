import { Injectable } from '@angular/core';
import Swal from 'sweetalert2';

@Injectable({
  providedIn: 'root'
})

export class MensajeService {
  showExito(mensaje: string) {
    Swal.fire({
      icon: 'success',
      title: '¡Éxito!',
      text: mensaje,
    });
  }

  showError(mensaje: string) {
    Swal.fire({
      icon: 'error',
      title: '¡Error!',
      text: mensaje,
    });
  }

  showAdvertencia(mensaje: string) {
    Swal.fire({
      icon: 'warning',
      title: '¡Advertencia!',
      text: mensaje,
    });
  }

  showInformacion(mensaje: string) {
    Swal.fire({
      icon: 'info',
      title: '¡Información!',
      text: mensaje,
    });
  }
}
