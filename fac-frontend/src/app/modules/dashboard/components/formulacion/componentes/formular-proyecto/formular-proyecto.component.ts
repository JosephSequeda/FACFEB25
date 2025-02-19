import { Component, OnInit } from '@angular/core';
import { Toast, bootstrap } from 'bootstrap';

@Component({
  selector: 'app-formular-proyecto',
  templateUrl: './formular-proyecto.component.html',
  styleUrls: ['./formular-proyecto.component.scss']
})
export class FormularProyectoComponent implements OnInit {
  
  textoHijo1: string;
  toast: any;

  constructor() {
    this.toast = new Toast(document.getElementById('errorToast'));

   }

  ngOnInit(): void {
  }

  public closeAlert(): void {
    this.toast.hide();
}

}
