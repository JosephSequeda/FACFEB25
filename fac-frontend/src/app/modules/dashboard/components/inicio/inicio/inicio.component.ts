import { Component, OnInit,ViewEncapsulation } from '@angular/core';
import { Proyecto } from 'src/app/shared/interfaces/proyecto.interface';
import { Proyect } from 'src/app/shared/models/project.model';
import { ProyectoService } from 'src/app/core/services/proyectos.service';
import { MatTable, MatTableDataSource } from '@angular/material/table';
import { MatPaginator } from '@angular/material/paginator';
import {MatSort} from '@angular/material/sort'
import { ViewChild } from '@angular/core';
import { VistaFormulacionComponent } from '../../formulacion/componentes/vista-formulacion/vista-formulacion.component';
import {MatDialog} from '@angular/material/dialog';
import {Router} from '@angular/router';
import { Observable, finalize } from 'rxjs';
import { AuthService } from 'src/app/core/services/auth.service';
import { InvestigadorDashboard } from 'src/app/core/services/saveStateService/StateInterface';
import { ModalCentrosComponent } from '../../centros-de-investigacion/modal-centros/modal-centros.component';
import { Toast } from 'bootstrap';
import { ProjectService } from 'src/app/core/services/project.service';
import { ModalInvestigadorComponent } from '../../modal-investigador/modal-investigador.component';
import { InvCenterService } from 'src/app/core/services/inv-center.service';

@Component({
  selector: 'app-inicio',
  templateUrl: './inicio.component.html',
  styleUrls: ['./inicio.component.scss',]
})


export class InicioComponent implements OnInit {
  public role='';
  public user;
  proyectos: Proyecto[] = [];
  
  private user_id: Observable<string> | undefined;
  private PATH_ROOT = 'dashboard/seguimiento-del-proyecto/';
  displayedColumns: string[] = ['nombreProyecto', 'nombreConvocatoria', 'ProyectoBloqueado', 'finalizado', 'date', 'acciones'];  
  dataSource = new MatTableDataSource<ProyectoAplanado>();
  dataSourceInvestigadoresEnCentros = new MatTableDataSource<InvestigadorDashboard>();
  displayedColumnsInvestigadores: string[] = ['nombre', 'identificacion', 'dedicacion','acciones'];  
  public centros = [];
  public showSecondTable = false;
  public showThirdTable = false;
  public showPropiedadesTable = false;
  public showNecesidadesTable = false;
  public ROLE_SUBDIRECTOR = 'Sub-Director';
  public ROLE_RESPONSABLE = "Responsable";
  public ROLE_JEFE = 'Jefe De Centro';
  public ROLE_COMANDANTE = 'Comandante';
  public centrosDeInvestigacion = [];
  public allProjectList: Proyect[] = [];
  public allProjectFilter: Proyect[] = [];
  public investigadores: InvestigadorDashboard[] = [];

  @ViewChild(MatSort) sort!: MatSort;
  @ViewChild(MatSort) sortInvestigadores!: MatSort;
  @ViewChild(MatPaginator) paginatorInvestigadores!: MatPaginator;
  @ViewChild(MatPaginator) paginator!: MatPaginator;  // La notación `!` es una aserción que este valor estará disponible cuando se necesite.
  toast: any;

  constructor(
    private proyectoService: ProyectoService,
    private projectService: ProjectService,
    private authService : AuthService,
    private dialog: MatDialog,
    private router: Router,
    private invCenterService: InvCenterService,
    
    
  ){ this.toast = new Toast(document.getElementById('errorToast'));}

  ngOnInit() {
   
    this.credenciales();
    this.initializeData();
  }

  private initializeData(): void {
    this.obtenerProyectos();
  }


  public viewCentroDetail(centro): void {
    const proyectos = this.allProjectList.filter(proyecto => proyecto.iniciarProyecto[0].centroDeInvestigacion === centro.name);
    this.dialog.open(ModalCentrosComponent, {data: {centro, proyectos}})
        .afterClosed().subscribe(response => {});
}

  private credenciales(): void {
    this.authService.getUserRole().subscribe({
      next: data => {
        this.user = data.user;
        this.role = this.user.role.name;        
      },
      error: error => {
        console.error('Error obteniendo informacion del usuario', error);
      }
    }); 
  }


applyFilter(event: Event) {
  const filterValue = (event.target as HTMLInputElement).value.trim().toLowerCase();
  this.dataSource.filter = filterValue;
}


aplicarFiltroInvestigadores(event: Event) {
  const filterValue = (event.target as HTMLInputElement).value.trim().toLowerCase();
  this.dataSourceInvestigadoresEnCentros.filter = filterValue;
}


obtenerProyectos(): void {
  this.projectService.getAll().subscribe({
    next: (response: { Proyectos: Proyect[] }) => {
      this.actualizarProyectos(response.Proyectos);
    },
    error: error => {
      console.error("Hubo un error al obtener los proyectos:", error);
    }
  });
}

private actualizarProyectos(proyectos: Proyect[]): void {
  this.allProjectList = proyectos;
  this.getInvestigadores();
  this.actualizarInterfazInvestigadores();
}

private actualizarInterfazInvestigadores(): void {
  console.log('investigadores: ' + this.investigadores);
  this.dataSourceInvestigadoresEnCentros.data = this.investigadores;
  this.dataSourceInvestigadoresEnCentros.sort = this.sortInvestigadores;
  this.dataSourceInvestigadoresEnCentros.paginator = this.paginatorInvestigadores;

  this.proyectoService.obtenerProyectos().subscribe(
    proyectos => this.procesarProyectosSegunRol(proyectos),
    error => console.error("Hubo un error al obtener los proyectos:", error)
  );
}

private procesarProyectosSegunRol(proyectos: any): void {
  if (this.isUserInManagementRole()) 
  {
        const proyectosAplanados: ProyectoAplanado[] = proyectos.map(proyecto => {

          return {
            idProyecto: proyecto._id,
            nombreProyecto: proyecto.iniciarProyecto[0].nombreProyecto,
            nombreConvocatoria: proyecto.Convocatoria.name,
            ProyectoBloqueado: proyecto.ProyectoBloqueado,
            finalizado: proyecto.finalizado,
            date: proyecto.date,
          };

        });
      this.dataSource.data = proyectosAplanados;
      this.dataSource.sort = this.sort;
      this.dataSource.paginator = this.paginator;
      
  } else if (this.role === 'Jefe De Centro') 
  {
      // Primero, obtén todos los centros de investigación.
      this.invCenterService.getAll().subscribe(centrosResponse => {
        // @ts-ignore
        const centrosDeInvestigacion = centrosResponse.invCenters;

        // Filtra los proyectos basados en los centros de investigación.
        const proyectosFiltrados = proyectos.filter(proyecto => {

          // Verifica si el usuario es jefe en algún centro.
          const isJefeDeCentro = centrosDeInvestigacion.some(centro => this.user._id === centro.jefe._id 
              && centro.name === proyecto.iniciarProyecto[0].centroDeInvestigacion);

          // Verifica si el usuario es el creador del proyecto.
          const isUserCreator = this.user._id.trim() === (<any>proyecto.UserId)._id.trim();

          return isUserCreator || isJefeDeCentro;
        });

        // Aplana los proyectos filtrados.
        const proyectosAplanados: ProyectoAplanado[] = proyectosFiltrados.map(proyecto => ({
          idProyecto: proyecto._id,
          nombreProyecto: proyecto.iniciarProyecto[0].nombreProyecto,
          nombreConvocatoria: proyecto.Convocatoria.name,
          ProyectoBloqueado: proyecto.ProyectoBloqueado,
          finalizado: proyecto.finalizado,
          date: proyecto.date,
        }));

        // Actualiza el dataSource.
        this.dataSource.data = proyectosAplanados;
        this.dataSource.sort = this.sort;
        this.dataSource.paginator = this.paginator;
      });
  } else {
        const proyectosFiltrados = proyectos.filter(proyecto => {

          
          const isUserCreator = this.user._id.trim() === (<any>proyecto.UserId)._id.trim();        
          const isUserInTeam = proyecto.EquipoInvestigaciones.some(investigador => this.user.identificacion == investigador.identificacion);


        
          return isUserCreator || isUserInTeam;
      
        });

          console.log('cantidad es '+ proyectosFiltrados.length);
          const proyectosAplanados: ProyectoAplanado[] = proyectosFiltrados.map(proyecto =>          
            {            
            return {
              idProyecto: proyecto._id,
              nombreProyecto: proyecto.iniciarProyecto[0].nombreProyecto,
              nombreConvocatoria: proyecto.Convocatoria.name,
              ProyectoBloqueado: proyecto.ProyectoBloqueado,
              finalizado: proyecto.finalizado,
              date: proyecto.date,
            };

          });

      
        this.dataSource.data = proyectosAplanados;
        this.dataSource.sort = this.sort;
        this.dataSource.paginator = this.paginator;
  }
}




// obtenerProyectos(): void {
  
//   this.projectService.getAll()
//       .subscribe({
//           next: (response: { Proyectos: Proyect[] }) => {
//               this.allProjectList = response.Proyectos;
//               this.getInvestigadores();
//               console.log('investigadores : '+  this.investigadores );
//               this.dataSourceInvestigadoresEnCentros.data= this.investigadores;
//               this.dataSourceInvestigadoresEnCentros.sort = this.sortInvestigadores;
//               this.dataSourceInvestigadoresEnCentros.paginator = this.paginatorInvestigadores;
//           },
//           error: error => {
//               console.error("Hubo un error al obtener los proyectos:", error);
//           }
//       });
//   this.proyectoService.obtenerProyectos().subscribe(
//     proyectos => 
//     {
//       if (this.isUserInManagementRole()) 
//       {        
        
//         const proyectosAplanados: ProyectoAplanado[] = proyectos.map(proyecto => {

//           return {
//             idProyecto: proyecto._id,
//             nombreProyecto: proyecto.iniciarProyecto[0].nombreProyecto,
//             nombreConvocatoria: proyecto.Convocatoria.name,
//             ProyectoBloqueado: proyecto.ProyectoBloqueado,
//             finalizado: proyecto.finalizado,
//             date: proyecto.date,
//           };

//         });

    
//       this.dataSource.data = proyectosAplanados;
//       this.dataSource.sort = this.sort;
//       this.dataSource.paginator = this.paginator;
//       }

//       else if (this.role==='Jefe De Centro') 
//       {

//         // Primero, obtén todos los centros de investigación.
//         this.invCenterService.getAll().subscribe(centrosResponse => {
//           // @ts-ignore
//           const centrosDeInvestigacion = centrosResponse.invCenters;
      
//           // Filtra los proyectos basados en los centros de investigación.
//           const proyectosFiltrados = proyectos.filter(proyecto => {
      
//             // Verifica si el usuario es jefe en algún centro.
//             const isJefeDeCentro = centrosDeInvestigacion.some(centro => this.user._id === centro.jefe._id 
//                 && centro.name === proyecto.iniciarProyecto[0].centroDeInvestigacion);
      
//             // Verifica si el usuario es el creador del proyecto.
//             const isUserCreator = this.user._id.trim() === (<any>proyecto.UserId)._id.trim();
      
//             return isUserCreator || isJefeDeCentro;
//           });
      
//           // Aplana los proyectos filtrados.
//           const proyectosAplanados: ProyectoAplanado[] = proyectosFiltrados.map(proyecto => ({
//             idProyecto: proyecto._id,
//             nombreProyecto: proyecto.iniciarProyecto[0].nombreProyecto,
//             nombreConvocatoria: proyecto.Convocatoria.name,
//             ProyectoBloqueado: proyecto.ProyectoBloqueado,
//             finalizado: proyecto.finalizado,
//             date: proyecto.date,
//           }));
      
//           // Actualiza el dataSource.
//           this.dataSource.data = proyectosAplanados;
//           this.dataSource.sort = this.sort;
//           this.dataSource.paginator = this.paginator;
//         });
//       }
    
//       else
//       {
        
//         const proyectosFiltrados = proyectos.filter(proyecto => {

//           const isUserCreator = this.user._id.trim() === (<any>proyecto.UserId).trim();        
//           const isUserInTeam = proyecto.EquipoInvestigaciones.some(investigador => this.user.identificacion == investigador.identificacion);
        
//             console.log("El usuario es el creador?", isUserCreator);
//             console.log("El usuario es parte del equipo?", isUserInTeam);

        
//           return isUserCreator || isUserInTeam;
      
//         });

//           console.log('cantidad es '+ proyectosFiltrados.length);
//           const proyectosAplanados: ProyectoAplanado[] = proyectosFiltrados.map(proyecto =>          
//             {            
//             return {
//               idProyecto: proyecto._id,
//               nombreProyecto: proyecto.iniciarProyecto[0].nombreProyecto,
//               nombreConvocatoria: proyecto.Convocatoria.name,
//               ProyectoBloqueado: proyecto.ProyectoBloqueado,
//               finalizado: proyecto.finalizado,
//               date: proyecto.date,
//             };

//           });

      
//         this.dataSource.data = proyectosAplanados;
//         this.dataSource.sort = this.sort;
//         this.dataSource.paginator = this.paginator;
//       }
    
//     }
  
//   );

// }


private isUserInManagementRole(): boolean {
  return ['Administrador', 'Director', 'Comandante', 'Sub-Director'].includes(this.role);
}


private showModalPDF(idProyecto: any, evaluar: any, valor: any, Evaluado: any): void {
  const data: VistaFormulacionData = {idProyecto, evaluar, valor, Evaluado};
  this.dialog.open(VistaFormulacionComponent, {data})
      .afterClosed().subscribe((response: any) => {
      this.router.navigate(['/dashboard']);
  });
}

public viewPDF(id: string): void {
  let valor: any[] = [];  // Ahora TypeScript sabe que valor es un array de any
  let Evaluado: any;  
  this.proyectoService.getById(id)
      .pipe(finalize(() => {
          this.showModalPDF(id, false, valor, Evaluado);
      }))
      .subscribe(response => {
          response.Proyecto.calificaciones.forEach((element:Proyecto) => {
            if (element["idEv"]._id === this.user_id) {
              valor = element["Valores"];
              Evaluado = element["Evaluado"];
          }
          });
      });
}

public goToDetail(id: string): void {
  console.log(`${this.PATH_ROOT}${id}`);
  this.router.navigate([`${this.PATH_ROOT}${id}`]);
}

public viewDetail(investigador): void {
  const data: InvestigadorDashboard = investigador;
  this.dialog.open(ModalInvestigadorComponent, {data})
      .afterClosed().subscribe(response => {});
}

private getInvestigadores(): void {  
  const idList = [];
  const proyects = this.allProjectList;  
  proyects.map(project => {
      project.EquipoInvestigaciones.map(investigador => {
          const {identificacion, nombres, apellido, dedicacion} = investigador;
          const {nombreProyecto, centroDeInvestigacion} = project.iniciarProyecto[0];
          if (idList.includes(identificacion)) {
              const investigadorActual = this.investigadores.find(inv => String(inv.identificacion) === String(identificacion));
              investigadorActual.dedicacion = Number(investigadorActual.dedicacion) + Number(dedicacion);
              this.addOtherProject(investigadorActual, centroDeInvestigacion, dedicacion, nombreProyecto);
          } else {
              this.investigadores.push({
                  nombre: `${nombres} ${apellido}`,
                  identificacion: identificacion.toString(),
                  dedicacion: Number(dedicacion),
                  centros: {[centroDeInvestigacion]: [{dedicacion: Number(dedicacion), nombreProyecto}]}
              });
              idList.push(identificacion);
          }
      });
  });
}

private addOtherProject(investigadorActual, centroDeInvestigacion, dedicacion, nombreProyecto): void {
  if (investigadorActual.centros[centroDeInvestigacion]) {
      const centroActual = investigadorActual.centros[centroDeInvestigacion]
          .filter(center => center.nombreProyecto === nombreProyecto);
      if (centroActual.length) {
          centroActual[0].dedicacion = centroActual[0].dedicacion + Number(dedicacion);
      } else {
          investigadorActual.centros[centroDeInvestigacion].push({dedicacion: Number(dedicacion), nombreProyecto});
      }
  } else {
      investigadorActual.centros = {
          ...investigadorActual.centros,
          [centroDeInvestigacion]: [{dedicacion: Number(dedicacion), nombreProyecto}]
      };
  }
}

}
interface ProyectoAplanado {
  idProyecto:string;
  nombreProyecto: string;
  nombreConvocatoria: string;
  ProyectoBloqueado: boolean;
  finalizado: boolean;
  date: string;
}

export interface VistaFormulacionData {
  idProyecto: string;
  evaluar: boolean;
  valor?: any;
  Evaluado?: boolean;
}