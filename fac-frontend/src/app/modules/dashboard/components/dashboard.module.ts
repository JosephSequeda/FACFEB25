import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common'; 
import {MatSidenavModule} from '@angular/material/sidenav';
import {MatIconModule} from '@angular/material/icon';
import {MatListModule} from '@angular/material/list';
import {MatButtonModule} from '@angular/material/button';
import {MatToolbarModule} from '@angular/material/toolbar';
import {MatCardModule} from '@angular/material/card';
import {MatMenuModule} from '@angular/material/menu';
import {MatTooltipModule} from '@angular/material/tooltip';
import {MatFormFieldModule} from '@angular/material/form-field';
import {MatDialogModule} from '@angular/material/dialog';
import {MatInputModule} from '@angular/material/input';
import {FormsModule, ReactiveFormsModule} from '@angular/forms';
import { MatTableModule } from '@angular/material/table';
import { MatPaginatorModule } from '@angular/material/paginator';
import { MatSortModule} from '@angular/material/sort';
import { MatSelectModule } from '@angular/material/select';
import { MatStepperModule } from '@angular/material/stepper';
// Importa MatAutocompleteModule desde @angular/material/autocomplete
import { MatAutocompleteModule } from '@angular/material/autocomplete';
//import { NgChartsModule } from 'ng2-charts';
import { NgChartsModule } from 'ng2-charts';

import {MatSlideToggleModule} from '@angular/material/slide-toggle';
import {MatProgressSpinnerModule} from '@angular/material/progress-spinner';
import {MatTabsModule} from '@angular/material/tabs';
import {MatDatepickerModule} from '@angular/material/datepicker';
import {MatNativeDateModule} from '@angular/material/core';


import {DashboardRoutingModule, routedComponents} from './dashboard-routing.module';
import {NavPerfilComponent} from './partials/nav-perfil/nav-perfil.component';
import { MenuComponent } from './partials/menu/menu.component';

import { HonorariosComponent } from './honorarios/honorarios/honorarios.component';
import { InicioComponent } from './inicio/inicio/inicio.component';
import { ConfirmDialogComponent } from './partials/Dialog/confirm-dialog/confirm-dialog.component';
import { SucessDialogComponent } from './partials/Dialog/sucess-dialog/sucess-dialog.component';
import { ActualizarHonorariosComponent } from './honorarios/honorarios/actualizar-honorarios/actualizar-honorarios.component';
import { VistaFormulacionComponent } from './formulacion/componentes/vista-formulacion/vista-formulacion.component';
import { InstructionalComponent } from './instructional/instructional.component';
import { VerIntructiveComponent } from './instructional/ver-intructive/ver-intructive.component';
import { CreateIntructionalComponent } from './instructional/create-intructional/create-intructional.component';
import { EvaluateProjectComponent } from './evaluate-project/evaluate-project.component';
import { VerFormulariosComponent } from './evaluacion/components/vista-proyectos/ver-formularios/ver-formularios.component';
import { VistaProyectosComponent } from './evaluacion/components/vista-proyectos/vista-proyectos.component';
import { EvaluacionComponent } from './evaluacion/evaluacion.component';
import { UsersComponent } from './users/users.component';
import { EditDialogComponent } from './users/edit-dialog/edit-dialog.component';
import { ConvocatoryAdminComponent } from './convocatory/convocatory.component';
import { EditDialogConComponent } from './convocatory/edit-dialog-con/edit-dialog-con.component';
import { ConvoCreateComponent } from './convocatory/convo-create/convo-create.component';
import { ConvoNewComponent } from './convocatory/convo-create/components/convo-new/convo-new.component';
import { CloneConvoComponent } from './convocatory/convo-create/components/clone-convo/clone-convo.component';
import { CentrosDeInvestigacionHomeComponent } from './centros-de-investigacion/centros-de-investigacion-home/centros-de-investigacion-home.component';
import { ModalCentrosComponent } from './centros-de-investigacion/modal-centros/modal-centros.component';
import { ListaProyectosModalComponent } from './lista-proyectos-modal/lista-proyectos-modal.component';
import { FirmasHomeComponent } from './firmas-home/firmas-home.component';
import { VistaFinalizacionComponent } from './vista-finalizacion/vista-finalizacion.component';
import { VistaBienesComponent } from './vista-bienes/vista-bienes.component';
import { CreateProyectComponent } from './formulacion/componentes/create-proyect/create-proyect.component';
import { CientificoTecnologicoComponent } from './formulacion/componentes/cientifico-tecnologico/cientifico-tecnologico.component';
import { AgregarInvestigadorComponent } from './formulacion/componentes/cientifico-tecnologico/components/equipo-investigacion/agregar-investigador/agregar-investigador.component';
import { RegistrarGrupoComponent } from './formulacion/componentes/cientifico-tecnologico/components/grupos/registrar-grupo/registrar-grupo.component';
import { GruposComponent } from './formulacion/componentes/cientifico-tecnologico/components/grupos/grupos.component';
import { EquipoInvestigacionComponent } from './formulacion/componentes/cientifico-tecnologico/components/equipo-investigacion/equipo-investigacion.component';
import { FinalizarPrTableComponent } from './finalizar_proyectos-table/finalizar_proyectos-table.component';
import { FinProyectosHomeComponent } from './finalizar_proyectos-home/finalizar_proyectos-home.component';
import { RegistrarPersonaComponent } from './formulacion/componentes/cientifico-tecnologico/components/equipo-investigacion/registrar-persona/registrar-persona.component';
import { ProjectSetupComponent } from './project-setup/project-setup.component';
import { ProductTypesComponent } from './project-setup/components/product-types/product-types.component';
import { ProjectEntriesComponent } from './project-setup/components/project-entries/project-entries.component';
import { InvestigationLinesComponent } from './project-setup/components/investigation-lines/investigation-lines.component';
import { InvestigationProgramsComponent } from './project-setup/components/investigation-programs/investigation-programs.component';
import { InvestigationSubProgramsComponent } from './project-setup/components/investigation-sub-programs/investigation-sub-programs.component';
import { InvestigationEndorsersComponent } from './project-setup/components/investigation-endorsers/investigation-endorsers.component';
import { InvestigationTypesComponent } from './project-setup/components/investigation-types/investigation-types.component';
import { GroupCategoriesComponent } from './project-setup/components/group-categories/group-categories.component';
import { InvTeamPersonPositionsComponent } from './project-setup/components/inv-team-person-positions/inv-team-person-positions.component';
import { AddComplementsComponent } from './formulacion/componentes/detalles-generales/components/complementos/add-complements/add-complements.component';
import { FormularProyectoComponent } from './formulacion/componentes/formular-proyecto/formular-proyecto.component';
import { FormulacionComponent } from './formulacion/formulacion.component';
import { InformacionGeneralComponent } from './formulacion/componentes/informacion-general/informacion-general.component';
import { DetallesGeneralesComponent } from './formulacion/componentes/detalles-generales/detalles-generales.component';
import { RiesgosComponent } from './formulacion/componentes/detalles-generales/components/riesgos/riesgos.component';
import { ResumenComponent } from './formulacion/componentes/detalles-generales/components/resumen/resumen.component';
import { ResultadosPreviosComponent } from './formulacion/componentes/detalles-generales/components/resultados-previos/resultados-previos.component';
import { ResultadosEsperadosComponent } from './formulacion/componentes/detalles-generales/components/resultados-esperados/resultados-esperados.component';
import { PlanteamientoDeProblemaComponent } from './formulacion/componentes/detalles-generales/components/planteamiento-de-problema/planteamiento-de-problema.component';
import { ObjetivosComponent } from './formulacion/componentes/detalles-generales/components/objetivos/objetivos.component';
import { MetodologiaComponent } from './formulacion/componentes/detalles-generales/components/metodologia/metodologia.component';
import { MarcoConceptualComponent } from './formulacion/componentes/detalles-generales/components/marco-conceptual/marco-conceptual.component';
import { InformacionComponent } from './formulacion/componentes/detalles-generales/components/informacion/informacion.component';
import { EstadoArteComponent } from './formulacion/componentes/detalles-generales/components/estado-arte/estado-arte.component';
import { ComplementosComponent } from './formulacion/componentes/detalles-generales/components/complementos/complementos.component';
import { BibliografiaComponent } from './formulacion/componentes/detalles-generales/components/bibliografia/bibliografia.component';
import { PresupuestoComponent } from './formulacion/componentes/presupuesto/presupuesto.component';
import { AnexoComponent } from './formulacion/componentes/anexo/anexo.component';
import { ComponentePresupuestalComponent } from './formulacion/componentes/presupuesto/components/componente-presupuestal/componente-presupuestal.component';
import { CronogramaComponent } from './formulacion/componentes/presupuesto/components/cronograma/cronograma.component';
import { ProductosEsperadosComponent } from './formulacion/componentes/presupuesto/components/productos-esperados/productos-esperados.component';
import { DialogAgregarComponent } from './formulacion/componentes/presupuesto/components/componente-presupuestal/dialog-agregar/dialog-agregar.component';
import { AddDetalleRubroComponent } from './formulacion/componentes/presupuesto/components/componente-presupuestal/add-detalle-rubro/add-detalle-rubro.component';
import { TablaHonorariosComponent } from './formulacion/componentes/presupuesto/components/componente-presupuestal/tabla-honorarios/tabla-honorarios.component';
import { AgregarActividadComponent } from './formulacion/componentes/presupuesto/components/cronograma/agregar-actividad/agregar-actividad.component';
import { AgregarProductoComponent } from './formulacion/componentes/presupuesto/components/productos-esperados/agregar-producto/agregar-producto.component';
import { ListaSeguimientoComponent } from './Lista_Seguimiento/lista-seguimiento/lista-seguimiento.component';
import { ProyectosComponent } from './Lista_Seguimiento/components/proyectos/proyectos.component';
import { PropiedadintHomeComponent } from './propiedad-intelectual/propiedadint-home/propiedadint-home.component';
import { CronogramaNewComponent } from './Lista_Seguimiento/components/cronograma-new/cronograma-new.component';
import { PremiosInvestigadoresPrHomeComponent } from './premios/premios-investigadores-pr-home/premios-investigadores-pr-home.component';
import { PremiosInvestigadorPrTableComponent } from './premios/premios-investigadores-pr-table/premios-investigadores-pr-table.component';
import { PremiosOtorgadosHomeComponent } from './premios/premios-otorgados-home/premios-otorgados-home.component';
import { PremiosOtorgadosTableComponent } from './premios/premios-otorgados-table/premios-otorgados-table.component';
import { ShowCalendarComponent } from './Lista_Seguimiento/components/show-calendar/show-calendar.component';
import { BienesServiciosHomeComponent } from './bienes-servicios/bienes-servicios-home/bienes-servicios-home.component';
import { BienesServiciosTableComponent } from './bienes-servicios/bienes-servicios-table/bienes-servicios-table.component';
import { VistaBienes2Component } from './bienes-servicios/vista-bienes/vista-bienes.component';
import { SeguimientoComponent } from './Lista_Seguimiento/components/seguimiento/seguimiento.component';
import { ReportesComponent } from './Lista_Seguimiento/components/reportes/reportes.component';
import { SeguimientoRubroComponent } from './Lista_Seguimiento/components/seguimiento-rubro/seguimiento-rubro.component';
import { EstadisticasComponent } from './Lista_Seguimiento/components/estadisticas/estadisticas.component';
import { AgregarPresupuestoComponent } from './Lista_Seguimiento/components/agregar-presupuesto/agregar-presupuesto.component';
import { ModalViewDocumentsRubroComponent } from './Lista_Seguimiento/components/modal-view-documents-rubro/modal-view-documents-rubro.component';
import { ActualizarGeneralComponent } from './honorarios/honorarios/actualizar-general/actualizar-general.component';
import { NecesidadesTableComponent } from './necesidades/necesidades-table/necesidades-table.component';
import { NecesidadesHomeComponent } from './necesidades/necesidades-home/necesidades-home.component';
import { PropiedadintTableComponent } from './propiedad-intelectual/propiedadint-table/propiedadint-table.component';
import { MiPerfilComponent } from './mi-perfil/mi-perfil.component';
import { ProyectosGeneralComponent } from './proyectos/proyectos.component';
import { EditConvenioModalComponent } from './edit-convenio-modal/edit-convenio-modal.component';
import { ModalInvestigadorComponent } from './modal-investigador/modal-investigador.component';
import { EditEntidadModalComponent } from './edit-entidad-modal/edit-entidad-modal.component';
import { ToastComponent } from './toast/toast.component';
import { DetalleRubroComponent } from './formulacion/componentes/presupuesto/components/componente-presupuestal/detalle-rubro/detalle-rubro.component';

import { UnidadesHomeComponent } from './unidades/unidades-home/unidades-home.component';

@NgModule({
    declarations: [
      ...routedComponents,
      UnidadesHomeComponent,
      DetalleRubroComponent,
      NavPerfilComponent,
      MenuComponent,
      HonorariosComponent,
      InicioComponent,
      ConfirmDialogComponent,
      SucessDialogComponent,
      ActualizarHonorariosComponent,
      VistaFormulacionComponent,
      InstructionalComponent,
      VerIntructiveComponent,
      CreateIntructionalComponent,
      EvaluateProjectComponent,
      VerFormulariosComponent,
      VistaProyectosComponent,
      EvaluacionComponent,
      UsersComponent,
      EditDialogComponent,
      ConvocatoryAdminComponent,
      EditDialogConComponent,
      ConvoCreateComponent,
      ConvoNewComponent,
      CloneConvoComponent,      
      CentrosDeInvestigacionHomeComponent,
      ModalCentrosComponent,
      ListaProyectosModalComponent,
      FirmasHomeComponent,
      VistaFinalizacionComponent,
      VistaBienesComponent,
      CreateProyectComponent,
      CientificoTecnologicoComponent,
      AgregarInvestigadorComponent,
      RegistrarGrupoComponent,
      GruposComponent,
      EquipoInvestigacionComponent,
      FinalizarPrTableComponent,
      FinProyectosHomeComponent,
      RegistrarPersonaComponent,
      ProjectSetupComponent,
      ProductTypesComponent,
      ProjectEntriesComponent,
      InvestigationLinesComponent,
      InvestigationProgramsComponent,
      InvestigationSubProgramsComponent,
      InvestigationEndorsersComponent,
      InvestigationTypesComponent,
      GroupCategoriesComponent,
      InvTeamPersonPositionsComponent,
      AddComplementsComponent,
      FormularProyectoComponent,
      FormulacionComponent,
      InformacionGeneralComponent,
      DetallesGeneralesComponent,
      RiesgosComponent,
      ResumenComponent,
      ResultadosPreviosComponent,
      ResultadosEsperadosComponent,
      PlanteamientoDeProblemaComponent,
      ObjetivosComponent,
      MetodologiaComponent,
      MarcoConceptualComponent,
      InformacionComponent,
      EstadoArteComponent,
      ComplementosComponent,
      BibliografiaComponent,
      PresupuestoComponent,
      AnexoComponent,
      ComponentePresupuestalComponent,
      CronogramaComponent,
      ProductosEsperadosComponent,
      DialogAgregarComponent,
      AddDetalleRubroComponent,
      TablaHonorariosComponent,
      AgregarActividadComponent,
      AgregarProductoComponent,
      ListaSeguimientoComponent,
      ProyectosComponent,
      PropiedadintHomeComponent,
      CronogramaNewComponent,
      PremiosInvestigadoresPrHomeComponent,
      PremiosInvestigadorPrTableComponent,
      PremiosOtorgadosHomeComponent,
      PremiosOtorgadosTableComponent,
      ShowCalendarComponent,
      BienesServiciosHomeComponent,
      BienesServiciosTableComponent,
      VistaBienes2Component,
      SeguimientoComponent,
      SeguimientoRubroComponent,
      AgregarPresupuestoComponent,
      ReportesComponent,
      EstadisticasComponent,
      ModalViewDocumentsRubroComponent,
      ActualizarGeneralComponent,
      NecesidadesTableComponent,
      NecesidadesHomeComponent,
      PropiedadintTableComponent,
      MiPerfilComponent,
      ProyectosGeneralComponent,
      EditConvenioModalComponent,
      ModalInvestigadorComponent,
      EditEntidadModalComponent,
      ToastComponent
    ],
    imports: [
      DashboardRoutingModule,
      CommonModule,
      MatSidenavModule,
      MatIconModule,
      MatListModule,
      MatButtonModule,
      MatToolbarModule,
      MatCardModule,
      MatMenuModule,
      MatTooltipModule,
      MatFormFieldModule,
      MatDialogModule,
      MatInputModule,
      FormsModule, ReactiveFormsModule,
      MatPaginatorModule,
      MatTableModule,
      MatSlideToggleModule,
      MatProgressSpinnerModule,
      MatTabsModule,
      MatDatepickerModule,
      MatNativeDateModule,
      ReactiveFormsModule,
      FormsModule,
      MatNativeDateModule,
      MatSortModule,
      MatSelectModule,
      MatStepperModule,
      MatAutocompleteModule,
      NgChartsModule
    ],  
    providers: [ConvoNewComponent,],
  })
  export class DashboardModule { }