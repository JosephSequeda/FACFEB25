import { NgModule } from '@angular/core';

import { HomeRoutingModule, routedComponents } from './home-routing.module';
import { FooterLandingpageComponent } from './landing-page/footer-landingpage/footer-landingpage.component';
import { ContactLandingpageComponent } from './landing-page/contact-landingpage/contact-landingpage.component';
import { MisionComponent } from './landing-page/mision/mision.component';
import { GaleryComponent } from './landing-page/galery/galery.component';
import { ModelInvestigationComponent } from './landing-page/model-investigation/model-investigation.component';
import { InfoFacComponent } from './landing-page/info-fac/info-fac.component';
import { SomosComponent } from './landing-page/somos/somos.component';
import { FunctionsComponent } from './landing-page/functions/functions.component';
import { NormativityComponent } from './landing-page/normativity/normativity.component';
import { SliderComponent } from './landing-page/slider/slider.component';
import { NavbarLandingpageComponent } from './landing-page/navbar-landingpage/navbar-landingpage.component';

import {MatIconModule} from '@angular/material/icon';
import {MatCardModule} from '@angular/material/card';

import {MatListModule} from '@angular/material/list';
import {MatSidenavModule} from '@angular/material/sidenav';
import {MatMenuModule} from '@angular/material/menu';
import {MatButtonModule} from '@angular/material/button';
import {MatGridListModule} from '@angular/material/grid-list';
import {MatFormFieldModule} from '@angular/material/form-field';
import {MatInputModule} from '@angular/material/input';
import {FormsModule, ReactiveFormsModule} from '@angular/forms';


@NgModule({
  declarations: [
    ...routedComponents,
    FooterLandingpageComponent,
    ContactLandingpageComponent,
    MisionComponent,
    GaleryComponent,
    ModelInvestigationComponent,
    InfoFacComponent,
    SomosComponent,
    FunctionsComponent,
    NormativityComponent,
    SliderComponent,
    NavbarLandingpageComponent,
  ],
  imports: [
    MatIconModule,
    MatCardModule,
    MatListModule,
    MatSidenavModule,
    MatMenuModule,
    MatButtonModule,
    MatGridListModule,
    MatFormFieldModule,
    MatInputModule,
    FormsModule,
    ReactiveFormsModule,    
    HomeRoutingModule
  ],  
  providers: [],
})

  export class HomeModule { }
  