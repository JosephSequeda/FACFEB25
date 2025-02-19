import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { HttpClient } from '@angular/common/http';
import { map } from 'rxjs/operators';
import { HttpParams } from '@angular/common/http';
import {MatToolbarModule} from '@angular/material/toolbar';

@Component({
  selector: 'landing-page',
  templateUrl: './landing-page.component.html'
})

export class LandingPageComponent implements OnInit {


  
  public isHiddenNormatividad = true;
  public isHiddenConvocatorias = true;
  public isHiddenSomos = true;
  public isHiddenSomosInfo = true;
  public isHiddenModeloInvestigacion = true;
  public isHiddenFunciones = true;
  public isHiddenCapacidades = true;
  public isHiddenPublicaciones = true;
  public isHiddenMision = true;
  public isHiddenContacto = true;
  images: Array<string>;


  constructor(private router: Router) {
    this.images = [];
  }

  ngOnInit() {
    this.isHiddenSomos = false;
    this.isHiddenSomosInfo = false;
    this.isHiddenModeloInvestigacion = false;
    this.isHiddenFunciones = false;
    this.isHiddenCapacidades = false;
    this.isHiddenPublicaciones = false;
    this.isHiddenMision = false;
    this.isHiddenContacto = false;
  }

  public displayCounter(opcion:string) {
    switch (opcion) {
      case 'somos':
        this.openHome();
        break;
      case 'modelo':
        this.openHome();
        break;
      case 'mision':
        this.openHome();
        break;
      case 'publicaciones':
        this.openHome();
        break;
      case 'normatividad':
        this.openNormatividad();
        break;
      case 'funciones':
        this.openHome();
        break;
      case 'contacto':
        this.openHome();
        break;
      case 'convocatoria':
        this.openConvocatoria();
        break;
      case 'login':
        this.openLogin();
        break;
    }

  }

  public openConvocatoria() {
    this.isHiddenConvocatorias = false;
    this.isHiddenNormatividad = true;
    this.isHiddenSomos = true;
    this.isHiddenSomosInfo = true;
    this.isHiddenModeloInvestigacion = true;
    this.isHiddenFunciones = true;
    this.isHiddenCapacidades = true;
    this.isHiddenPublicaciones = true;
    this.isHiddenMision = true;
    this.isHiddenContacto = true;
  }

  public openNormatividad() {
    this.isHiddenNormatividad = false;
    this.isHiddenConvocatorias = true;
    this.isHiddenSomos = true;
    this.isHiddenSomosInfo = true;
    this.isHiddenModeloInvestigacion = true;
    this.isHiddenFunciones = true;
    this.isHiddenCapacidades = true;
    this.isHiddenPublicaciones = true;
    this.isHiddenMision = true;
    this.isHiddenContacto = true;
  }

  public openHome() {
    this.isHiddenNormatividad = true;
    this.isHiddenConvocatorias = true;
    this.isHiddenSomos = false;
    this.isHiddenSomosInfo = false;
    this.isHiddenModeloInvestigacion = false;
    this.isHiddenFunciones = false;
    this.isHiddenCapacidades = false;
    this.isHiddenPublicaciones = false;
    this.isHiddenMision = false;
    this.isHiddenContacto = false;
  }

  public openLogin() {
    this.router.navigate(['/login/sign-in']);
  }

  currentSection = 'home';

  windowScroll() {
      const navbar = document.getElementById('navbar');
      if (navbar) {  // Verificar que navbar no es nulo
          if (document.body.scrollTop >= 50 || document.documentElement.scrollTop > 50) {
              navbar.classList.add('nav-sticky');
          } else {
              navbar.classList.remove('nav-sticky');
          }
      } else {
          console.error('Elemento con ID "navbar" no encontrado.');
      }
  }
  
  toggleMenu() {
      const navbarCollapse = document.getElementById('navbarCollapse');
      if (navbarCollapse) {  // Verificar que navbarCollapse no es nulo
          navbarCollapse.classList.toggle('show');
      } else {
          console.error('Elemento con ID "navbarCollapse" no encontrado.');
      }
  }
  

  onSectionChange(sectionId: string) {
    this.currentSection = sectionId;
  }
}

