import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class ToastService {

  showWarning(message: string) {
    this.showToast('bg-warning', '🚧 WARNING 🚧', message);
  }

  showError(message: string) {
    this.showToast('bg-danger', '❌ ERROR ❌', message);
  }

  showInfo(message: string) {
    this.showToast('bg-info', 'ℹ️ INFO ℹ️', message);
  }

  showSuccess(message: string) {
    this.showToast('bg-success', '✅ ÉXITO ✅', message);
  }  

  showToast(bgClass: string, title: string, message: string) {
    // Crea un nuevo elemento para el toast
    const toastElement = document.createElement('div');
    toastElement.classList.add('toast', bgClass);

    // Estructura del toast
    toastElement.innerHTML = `
      <div class="toast-header">
        <strong class="me-auto">${title}</strong>
        <button type="button" class="btn-close" data-dismiss="toast" aria-label="Close"></button>
      </div>
      <div class="toast-body" style="color: white;">${message}</div>
    `;

    // Agrega el elemento del toast al contenedor de toasts en tu aplicación
    const toastContainer = document.querySelector('.toast-container');
    if (toastContainer) {
      toastContainer.appendChild(toastElement);
    }

    // Muestra el toast
    setTimeout(() => {
      toastElement.classList.add('show');
    }, 100);

    // Configura el tiempo para ocultar el toast (ejemplo: 5 segundos)
    setTimeout(() => {
      toastElement.classList.remove('show');
      // Elimina el elemento del toast después de que se haya ocultado
      toastElement.addEventListener('transitionend', () => {
        if (toastElement.parentNode) {
          toastElement.parentNode.removeChild(toastElement);
        }
      });
    }, 8000);  // Ajusta el tiempo de visualización según sea necesario
  }
}