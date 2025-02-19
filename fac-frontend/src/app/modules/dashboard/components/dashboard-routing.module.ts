import {NgModule} from '@angular/core';
import {Routes, RouterModule} from '@angular/router';
import { authGuard } from '../../../core/guards/auth.guard';

import { DashboardComponent } from './dashboard.component';
import { HonorariosComponent } from './honorarios/honorarios/honorarios.component';
import { InicioComponent } from './inicio/inicio/inicio.component';
import {EvaluacionComponent} from './evaluacion/evaluacion.component';
import { UsersComponent } from './users/users.component';
import { ConvocatoryAdminComponent } from './convocatory/convocatory.component';
import { CentrosDeInvestigacionHomeComponent } from './centros-de-investigacion/centros-de-investigacion-home/centros-de-investigacion-home.component';
import { FirmasHomeComponent } from './firmas-home/firmas-home.component';
import { FinProyectosHomeComponent } from './finalizar_proyectos-home/finalizar_proyectos-home.component';
import { ProjectSetupComponent } from './project-setup/project-setup.component';
import { FormularProyectoComponent } from './formulacion/componentes/formular-proyecto/formular-proyecto.component';
import { FormulacionComponent } from './formulacion/formulacion.component';
import { InstructionalComponent } from './instructional/instructional.component';
import { ListaSeguimientoComponent } from './Lista_Seguimiento/lista-seguimiento/lista-seguimiento.component';
import { PropiedadintHomeComponent } from './propiedad-intelectual/propiedadint-home/propiedadint-home.component';
import { PremiosInvestigadoresPrHomeComponent } from './premios/premios-investigadores-pr-home/premios-investigadores-pr-home.component';
import { PremiosOtorgadosHomeComponent } from './premios/premios-otorgados-home/premios-otorgados-home.component';
import { BienesServiciosHomeComponent } from './bienes-servicios/bienes-servicios-home/bienes-servicios-home.component';
import { SeguimientoComponent } from './Lista_Seguimiento/components/seguimiento/seguimiento.component';
import { NecesidadesHomeComponent } from './necesidades/necesidades-home/necesidades-home.component';
import { ProyectosGeneralComponent } from './proyectos/proyectos.component';
import { MiPerfilComponent } from './mi-perfil/mi-perfil.component';
import { UnidadesHomeComponent } from './unidades/unidades-home/unidades-home.component';


const routes: Routes = [
    {
        
        path: '',        
        component: DashboardComponent,
        children: [        
            {
                path: '',
                component: InicioComponent,
                canActivate: [authGuard],
                data: {permission: 'view.dashboard', title: 'Dashboard' }                
            },
            {
                path: 'honorarios',
                component: HonorariosComponent,
                canActivate: [authGuard],
                data: {permission: 'view.manage-honorarios', title: 'Honorarios' }                
            },
            {
                path: 'usuarios',
                component: UsersComponent,
                canActivate: [authGuard],
                data: {permission: 'view.manage-users', title: 'Usuarios del sistema' }                
            },
            {
                path: 'convenios',
                component: ConvocatoryAdminComponent,
                canActivate: [authGuard],
                data: {permission: 'view.manage-convenios', title: 'Listado de Convenios' }                
            },
            {
                path: 'centros-de-investigacion',
                component: CentrosDeInvestigacionHomeComponent,
                canActivate: [authGuard],
                data: {permission: 'view.manage-centros-investigacion', title: 'Centros de Investigacion' }                
            },
            {
                path: 'firmas',
                component: FirmasHomeComponent,
                canActivate: [authGuard],
                data: {permission: 'view.manage-firmas', title: 'Modulo de Firmas' }                
            },                                      
            // {
            //     path: 'unidades',
            //     canActivate: [authGuard],
            //     data: 
            //     loadChildren: () => import('./unidades/unidades.module').then(m => m.UnidadesModule),                
            // }, 
            {
                path: 'unidades',
                component: UnidadesHomeComponent,
                canActivate: [authGuard],
                data: {permission: 'view.manage-unidades', title: 'Unidades' },
            },
            
            {
                path: 'finalizar-proyectos',
                component: FinProyectosHomeComponent,
                canActivate: [authGuard],
                data: {permission: 'view.manage-finalizar-proyectos', title: 'Modulo de Finalizacion de Proyectos' }                
            },
            
            {
                path: 'project/:id',
                component: ProjectSetupComponent,
                canActivate: [authGuard],
                data: {permission: 'view.manage-finalizar-proyectos', title: 'Crear Proyecto' }                
            },

            {
                path: 'formulacion-de-convenios',
                component: FormulacionComponent,
                canActivate: [authGuard],
                data: {permission: 'view.formular-convenios', title: 'Listado de Convocatorias' }                
            },
            {
                path: 'necesidades',
                component: NecesidadesHomeComponent,
                canActivate: [authGuard],
                data: {permission: 'view.manage-necesidades', title: 'Necesidades' }                
            },


            {
                path: 'formular/:id',
                component: FormularProyectoComponent,
                canActivate: [authGuard],
                data: {permission: 'view.formular-convenios', title: 'Formular Nuevo Proyecto' }                
            },

            {
                path: 'mi-perfil/:id',
                component: MiPerfilComponent,
                canActivate: [authGuard],
                data: {permission: 'view.mi-perfil', title: 'Editar Mi Perfil' }                
            },
            
            

            {
                path: 'lista-de-seguimientos',
                component: ListaSeguimientoComponent,
                canActivate: [authGuard],
                data: {permission: 'view.manage-seguimientos', title: 'Listado de convocatorias para hacer seguimiento' }                
            },

            {
                path: 'lista-de-instructivos',
                component: InstructionalComponent,
                canActivate: [authGuard],
                data: {permission: 'view.manage-instructivosXXXX', title: 'Intructivos para los proyectos activos' }                
            },

            {
                path: 'proyectos-en-el-sistema',
                component: ProyectosGeneralComponent,
                canActivate: [authGuard],
                data: {permission: 'view.manage-users', title: 'Proyectos en General' }                
            },
                        

            {
                path: 'mis-proyectos',
                component: EvaluacionComponent,
                canActivate: [authGuard],
                data: {permission: 'view.manage-proyectos', title: 'Proyectos Clasificados por Convocatorias' }                
            },

            {
                path: 'evaluacion-de-proyectos',
                component: EvaluacionComponent,
                canActivate: [authGuard],
                data: {permission: 'view.manage-evaluacion', title: 'Evaluacion de Proyectos Clasificados por Convocatorias' }                
            },

            {
                path: 'propiedad-intelectual',
                component: PropiedadintHomeComponent,
                canActivate: [authGuard],
                data: {permission: 'view.manage-propiedad-i', title: 'Propiedad Intelecual' }                
            },
                                
            {
                path: 'premiar-investigador',
                component: PremiosInvestigadoresPrHomeComponent,
                canActivate: [authGuard],
                data: {permission: 'view.manage-premiar-inv', title: 'Premiar a inverstigadores' }                
            },

            {
                path: 'premios-otorgados',
                component: PremiosOtorgadosHomeComponent,
                canActivate: [authGuard],
                data: {permission: 'view.manage-premios', title: 'Premios Otorgados' }                
            },
            {
                path: 'bienes-servicios',
                component: BienesServiciosHomeComponent,
                canActivate: [authGuard],
                data: {permission: 'view.manage-bienes', title: 'Bienes y Servicios' }                
            }, 

            {
                path: 'seguimiento-del-proyecto/:id',
                component: SeguimientoComponent,
                canActivate: [authGuard],
                data: {permission: 'view.dashboard', title: 'Seguimiento del Proyecto' }                
            },
            {
                path: '**',
                redirectTo: '',
                pathMatch: 'full',
            },            
          ],
    }
];

@NgModule({
    imports: [RouterModule.forChild(routes)],
    exports: [RouterModule],
})

export class DashboardRoutingModule {
}
export const routedComponents = [DashboardComponent];