import { Component } from '@angular/core';

@Component({
  selector: 'app-toast',
  templateUrl: './toast.component.html',
  styleUrls: ['./toast.component.scss']
})
export class ToastComponent {
  toastTitle: string;
  toastMessage: string;
  isVisible: boolean = false;

  showToast(title: string, message: string) {
    this.toastTitle = title;
    this.toastMessage = message;
    this.isVisible = true;

    setTimeout(() => {
      this.isVisible = false;
    }, 8000);  // Cierra el toast después de 8 segundos (ajusta el tiempo según lo desees).
  }

  closeToast() {
    this.isVisible = false;
  }
}
