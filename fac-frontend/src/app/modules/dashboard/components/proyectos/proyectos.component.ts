import { Component,Inject,OnInit } from '@angular/core';
import { ViewChild } from '@angular/core';
import { Proyecto } from 'src/app/shared/interfaces/proyecto.interface';
import { LineaInvestigacion } from 'src/app/shared/interfaces/lineas-de-investigacion.interface';
import { ProyectoService } from 'src/app/core/services/proyectos.service';
import { MatTableDataSource } from '@angular/material/table'
import {MatSort} from '@angular/material/sort'
import { MatPaginator } from '@angular/material/paginator';
import { InvestigationLinesService } from 'src/app/core/services/investigation-lines.service';
import { MatDialog } from '@angular/material/dialog';
import { EditConvenioModalComponent } from '../edit-convenio-modal/edit-convenio-modal.component';
import { ProjectService } from 'src/app/core/services/project.service';
import {SucessDialogComponent} from '../partials/Dialog/sucess-dialog/sucess-dialog.component';
import { EditEntidadModalComponent } from '../edit-entidad-modal/edit-entidad-modal.component';
import { MensajeService } from 'src/app/core/services/mensaje.service';
import { ToastService } from 'src/app/core/services/toast.service';



@Component({
  selector: 'app-proyectos',
  templateUrl: './proyectos.component.html',
  styleUrls: ['./proyectos.component.scss']
})
export class ProyectosGeneralComponent implements OnInit {

  proyectos: Proyecto[] = [/* proyectos */];
  lineasInvestigacion: LineaInvestigacion[] = [/* líneas de investigación */];
  
  dataSource = new MatTableDataSource<ProyectoAplanado>();
  displayedColumns: string[] = ['nombreProyecto', 'nombreConvocatoria', 'ProyectoBloqueado', 'finalizado', 'date', 'acciones'];
  @ViewChild(MatSort) sort!: MatSort;
  @ViewChild(MatPaginator) paginator!: MatPaginator;


  constructor(       
    private proyectoService: ProyectoService,
    private projectService: ProjectService,
    private investigationService: InvestigationLinesService,
    public dialog: MatDialog,
    private mensajeService: MensajeService,
    private toastService: ToastService
  ){ }

  

  ngOnInit() {
    this.obtenerLineasDeInvestigacion();    
    this.obtenerProyectos();
    this.dataSource.filterPredicate = (data: ProyectoAplanado, filter: string) => {
      const nombreCoincide = data.nombreProyecto.toLowerCase().includes(filter);
      //const lineaCoincide = data.lineas_de_investigacion.some(linea => linea.descr.toLowerCase().includes(filter));
      return nombreCoincide;
  };

  }


  obtenerProyectos(): void {
    
    this.proyectoService.obtenerProyectos().subscribe(
      proyectos => {               
  
          const proyectosAplanados: ProyectoAplanado[] = proyectos.map(proyecto => {
  
            return {
              idProyecto: proyecto._id,
              Convocatoria: proyecto.Convocatoria._id,
              nombreProyecto: proyecto.iniciarProyecto[0].nombreProyecto,
              nombreConvocatoria: proyecto.Convocatoria.name,
              ProyectoBloqueado: proyecto.ProyectoBloqueado,
              finalizado: proyecto.finalizado,
              date: proyecto.date,              
              //lineas_de_investigacion: this.filtrarLineasDeInvestigacionPorConvocatoria(proyecto.Convocatoria._id)              
            };
              
          });
            
        this.dataSource.data = proyectosAplanados;
        this.dataSource.sort = this.sort;
        this.dataSource.paginator = this.paginator;
      
      
    }
    );
  }


  applyFilter(event: Event) {
    const filterValue = (event.target as HTMLInputElement).value.trim().toLowerCase();
    this.dataSource.filter = filterValue;
  }

  obtenerLineasDeInvestigacion(): void {
    this.investigationService.getAll().subscribe(data => {
      this.lineasInvestigacion = data;      
    });
  }
  
  filtrarLineasDeInvestigacionPorConvocatoria(convocatoriaId: string): LineaInvestigacion[] {
    
    return this.lineasInvestigacion.filter(linea => linea.Convocatoria._id === convocatoriaId);
  }

  ActualizarConvenio(idProyecto: string): void {
    this.projectService.getById(idProyecto).subscribe({
        next: response => {
            const proyecto = response.Proyecto;

            if (proyecto) {
                const dialogRef = this.dialog.open(EditConvenioModalComponent, {
                    width: '500px',
                    data: proyecto  // Pasas el proyecto al modal
                });

                dialogRef.afterClosed().subscribe(result => {
                    if (result) {
                        this.mensajeService.showExito('El proyecto se Actualizado Correctamente');
                        this.toastService.showSuccess(`El proyecto se Actualizado Correctamente`);
                        this.obtenerProyectos();
                    }
                });
            } else {
                this.toastService.showError(`Error al obtener el proyecto con ID ${idProyecto}`);
                this.mensajeService.showError('Error al obtener el proyecto con ID');
            }
        },
        error: error => {
            this.toastService.showError(`Error al obtener el proyecto con ID ${idProyecto}`);
            this.mensajeService.showError('Error al obtener el proyecto con ID');
            console.error(`Error al obtener el proyecto con ID ${idProyecto}:`, error);
        }
    });
}



abrirModalEditarEntidad() {
  const dialogRef = this.dialog.open(EditEntidadModalComponent, {
    width: '500px',
  });

  dialogRef.afterClosed().subscribe(result => {
    if (result) {      
      this.mensajeService.showExito('Entidad Actualizada Correctamente');
      this.toastService.showSuccess(`Entidad Actualizada Correctamente`);
      this.obtenerProyectos();
    }
  });
}






}
interface ProyectoAplanado {
  idProyecto:string;
  Convocatoria:string;
  nombreProyecto: string;
  nombreConvocatoria: string;
  ProyectoBloqueado: boolean;
  finalizado: boolean;
  date: string;
  //lineas_de_investigacion: LineaInvestigacion[];
}

interface Convocatoria{
  _id:string,
  name: string;
  Descripcion:string;
  isActive: boolean;  
}