import {
  AfterViewInit,
  Component,
  OnInit,
  ViewChild,
} from "@angular/core";
import { MatSort } from "@angular/material/sort";
import { MatTableDataSource } from "@angular/material/table";
import { UpdateNececidadesTableServiceService } from "src/app/core/services/update-nececidades-table-service.service";
import { NecesidadService } from "src/app/core/services/necesidad.service";
import { finalize } from "rxjs/operators";
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import {  FormBuilder, FormControl, FormGroup } from '@angular/forms'; //Se importa Formbuilder y Validators para crear formularios y validar campos
import { AuthService } from 'src/app/core/services/auth.service';

import { InvestigationProgramService } from "src/app/core/services/investigation-program.service";
import { InvestigationSubProgramService } from "src/app/core/services/investigation-sub-program.service";
import { InvestigationLinesService } from "src/app/core/services/investigation-lines.service";

interface Food {
  value: string;
  viewValue: string;
}

interface programaInterfaz {
  value: string;
  viewValue: string;
}
interface subprograma {
  value: string;
  viewValue: string;
}
interface lineasinv {
  value: string;
  viewValue: string;
}

@Component({
  selector: "app-necesidades-table",//Exportar componente
  templateUrl: "./necesidades-table.component.html",
  styleUrls: ["./necesidades-table.component.scss"],
})


export class NecesidadesTableComponent implements OnInit, AfterViewInit {

  id: string | null;

  consecutivo: string;
  name: string;
  descripcion: string;
  porque: string;
  selectedValue: number;
  lineasinv: string;
  subprograma: string;
  programa: string;

  optionns:Food[] = [
    {value: 'option-0', viewValue: '1'},
    {value: 'option-1', viewValue: '2'},
    {value: 'option-2', viewValue: '3'},
    {value: 'option-3', viewValue: '4'},
    {value: 'option-4', viewValue: '5'}
  ];
  
  public LinesIns= [];
  public ProgamIns= [];
  public ProgamSubIns= [];
  public LinsIns=[];
  public formNecesidad: FormGroup;

  public displayedColumnsNecesidades: string[] = [
    "selectedValue",
    "consecutivo",
    "name",
    "programa",
    "subprograma",
    "lineasinv",
    "descripcion",
    "porque",
    "acciones",
  ];

  public necesidades: any;

  public role='';
  public user;


  public sesion_rol = ''; //Traemos el rol logeado

  @ViewChild("clasificar") clasificar = new MatSort();
  dataSourceNecesidades = new MatTableDataSource();

  constructor(    
    private investigationLinesService: InvestigationLinesService,
    private investigationProgramService: InvestigationProgramService,
    private investigationSubProgramService: InvestigationSubProgramService,
    private necesidadService: NecesidadService,
    private updateNececidadesTableServiceService: UpdateNececidadesTableServiceService,
    private fb: FormBuilder,
    private authService : AuthService,
    private modal:NgbModal,){}


    private credenciales(): void {
      this.authService.getUserRole().subscribe({
        next: data => {
          this.user = data.user;
          this.sesion_rol = this.user.role.name;        
        },
        error: error => {
          console.error('Error obteniendo informacion del usuario', error);
        }
      }); 
    }

  metodoActualizarNecesidad(){
    const datos = this.formNecesidad.value;
    //console.log(this.formNecesidad.value);

    if (this.id !== null) {
      this.necesidadService.patchNecesidad(this.id, datos).subscribe(data=>{
        //console.log("Editado con éxito");
      }, error =>{
        //console.log("Error al agregar");
        //console.log(error);
      })
      this.updateNececidadesTableServiceService.updateTablenecesitadesObs$.subscribe(
        () => {
          this.getNecesidades();
        }
      );
    }
  }

  openModalEdit(idNecesidad){
    this.id = idNecesidad;
  }

  ngOnInit(): void {
    this.credenciales();
    this.getProgramss();
    this.builder();
    this.getNecesidades();
    this.updateNececidadesTableServiceService.updateTablenecesitadesObs$.subscribe(
      () => {
        this.getNecesidades();
      }
    );
  }

  applyFilterNecesidades(filterValue: string) {
      this.dataSourceNecesidades.filter = filterValue.trim().toLowerCase();
  }

  public removeNecesidad(id: string): void {
    this.necesidadService
      .removeUnidad(id)
      .pipe(
        finalize(() => this.updateNececidadesTableServiceService.updateTable())
      )
      .subscribe((nuevoCentro) => {});
  }

  ngAfterViewInit() {
    this.dataSourceNecesidades.sort = this.clasificar;
    //console.log(this.clasificar);
  }

  private getNecesidades(): void {
    this.necesidadService.getAll().subscribe((necesidad) => {
      //console.log("necesidad >>>", necesidad);
      // @ts-ignore
      this.necesidades = necesidad.necesidades;
      this.dataSourceNecesidades.data = this.necesidades;
    });
  }

  //Obteniendo enlistables
  private getProgramss(): void{
    this.investigationProgramService.getAll()
        .subscribe(invPrograms => {
            this.ProgamIns = [];
            invPrograms.map(invProgram => {
              if (invProgram.descr){
                  this.ProgamIns.push(invProgram);
                  // console.log("Abajo getProgramss")
                  // console.log(this.ProgamIns)
              }
            });
        });

    this.investigationSubProgramService.getAll()
        .subscribe(invSubPrograms => {
            this.ProgamSubIns = [];
            invSubPrograms.map(invSubProgram => {
              if (invSubProgram.descr){
                  this.ProgamSubIns.push(invSubProgram);
              }
            });
        });
    this.investigationLinesService.getAll()
        .subscribe(invLines => {
            this.LinsIns = [];
            invLines.map(invLine => {
              if (invLine.descr){
                  this.LinsIns.push(invLine);
              }
            });
        });
  }
  //Construir formulario, se deben parecer los campos
  private builder(): void {
    this.formNecesidad = this.fb.group({
      name: new FormControl(''),
      descripcion: new FormControl(''),
      porque: new FormControl(''),
      programa: new FormControl(''),
      subprograma: new FormControl(''),
      lineasinv: new FormControl(''),
      selectedValue: new FormControl(''),
    });
  }
}
