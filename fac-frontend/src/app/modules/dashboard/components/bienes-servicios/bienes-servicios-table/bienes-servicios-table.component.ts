import {
  AfterContentChecked,
  AfterViewInit,
  Component,
  OnInit,
  ViewChild,
} from "@angular/core";
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { MatSort } from "@angular/material/sort";
import { MatTableDataSource } from "@angular/material/table";
import { finalize } from "rxjs/operators";
import { FormBuilder } from '@angular/forms'; 
import { Router } from '@angular/router';
import { UserModel } from 'src/app/shared/models/user.model';
import { AuthService } from "src/app/core/services/auth.service";
import {MatDialog} from '@angular/material/dialog';

import { ProjectService } from "src/app/core/services/project.service";
import { bienesService } from "src/app/core/services/bienes.service";

import { VistaBienes2Component, VistaBienesData } from "../vista-bienes/vista-bienes.component";
import { Role } from "src/app/shared/models/role.model";

@Component({
  selector: 'app-bienes-servicios-table',
  templateUrl: './bienes-servicios-table.component.html',
  styleUrls: ['./bienes-servicios-table.component.scss']
})

export class BienesServiciosTableComponent implements OnInit, AfterViewInit {  
  dataSource = new MatTableDataSource();
  dataSourceBienes = new MatTableDataSource();
  @ViewChild("clasificar") clasificar = new MatSort();

  public displayedColumns2: string[] = [
    "proyecto",
    "acciones",
  ];
  public displayedColumnsBienes: string[] = [
    "bien/servicio",
    "acciones",
  ];
  public proyecto_usar;
  public hayProyectos = false;
  public sesion_user;
  public listaProyectos;
  public listaBienes;

  constructor(
    private modal:NgbModal,
    private fb: FormBuilder,
    private dialog: MatDialog,
    private router: Router,
    private auth: AuthService,
    
    private proyectoService: ProjectService,
    private bienesService: bienesService,
    ){
    }

  ngOnInit(): void {
    this.auth.getUserByToken().subscribe({
      next: (response) => {
        if ('user' in response) {
          this.sesion_user = response.user;
        } else {
          console.error('La propiedad "user" no existe en la respuesta:', response);
        }
      },
      error: (error) => {
        console.error('Error obteniendo el usuario:', error);
      }
    });

    this.getProyectos();
  }

  ngAfterViewInit() {
    this.dataSource.sort = this.clasificar;
  }

  applyFilter(filterValue: string) {
    this.dataSource.filter = filterValue.trim().toLowerCase();
  }

  metodobasura(){
  }

  private getProyectos(){
    this.hayProyectos = false;
    //Obtenemos los proyectos cuyo inv.principal coincidan con el usuario logeado.
    this.proyectoService.getAll().subscribe((proyecto)=>{
        this.listaProyectos = [];

        for (let pr of proyecto.Proyectos) {
          //Valida que esté involucrado al proyecto como jefe de centro, inv. principal o gestor acti
          if( (this.sesion_user.role.name == "Jefe De Centro")||(pr.firmas_finalizar[1].idQuienFirma == this.sesion_user._id)|| (pr.firmas_finalizar[3].idQuienFirma == this.sesion_user._id)){
            this.hayProyectos=true;
            this.listaProyectos.push(pr);
          }
        }
        this.dataSource.data = this.listaProyectos;
    })
  }

  openModalBienes(proyecto){
    this.proyecto_usar = proyecto;
    this.listaBienes = [];
    this.bienesService.getAll().subscribe(bienes=>{
      for (let iterador of bienes) {
        if (iterador.proyecto._id == proyecto._id) {
          this.listaBienes.push(iterador);
        }
      }
      this.dataSourceBienes.data = this.listaBienes;
    });
  }

  public viewPDF(id: string, accion: string): void {
    let valor = [];
    let Evaluado;
    this.bienesService.getById(id)
        .pipe(finalize(() => {
          this.showModalPDFBienes(id);
        }))
        .subscribe(response => {
            response.Proyecto.calificaciones.forEach(element => {
                if (element.idEv._id === this.sesion_user._id) {
                    valor = element.Valores;
                    Evaluado = element.Evaluado;
                }
            });
        });
  }

  private showModalPDFBienes(_id): void {
    const data: VistaBienesData = {_id};
    this.dialog.open(VistaBienes2Component, {data})
        .afterClosed().subscribe(response => {
        this.router.navigate(['/dashboard/bienes-servicios']);
    });
  }
}