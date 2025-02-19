import {NgModule} from '@angular/core';
import {Routes, RouterModule} from '@angular/router';
import {HomeComponent} from './home.component';
import {LandingPageComponent} from './landing-page/landing-page.component';
import {SomosComponent} from './landing-page/somos/somos.component';


const routes: Routes = [
    {
        path: '',
        component: HomeComponent,
        children: [
            {
                path: '', component: LandingPageComponent,
            },
            {
                path: 'somos',
                component: SomosComponent,
            },                       
        ],
    }
];

@NgModule({
    imports: [
        RouterModule.forChild(routes),
    ],
    exports: [
        RouterModule,
    ],
    providers: []
})
export class HomeRoutingModule {

}

export const routedComponents = [
    HomeComponent,
    LandingPageComponent,
];
