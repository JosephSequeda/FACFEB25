import {FormBuilder, FormControl, FormGroup} from '@angular/forms';

import {AfterViewInit, Component, OnInit, ViewChild} from '@angular/core';

import { InvestigationProgramService } from 'src/app/core/services/investigation-program.service';
import { InvestigationSubProgramService } from 'src/app/core/services/investigation-sub-program.service';

import { InvestigationLinesService } from 'src/app/core/services/investigation-lines.service';
import { UserModel } from 'src/app/shared/models/user.model';
import {finalize} from 'rxjs/operators';
import { NecesidadService } from 'src/app/core/services/necesidad.service';

import { UpdateNececidadesTableServiceService } from 'src/app/core/services/update-nececidades-table-service.service';
import { MatSort } from '@angular/material/sort';
import { MatTableDataSource } from '@angular/material/table';
import { AuthService } from 'src/app/core/services/auth.service';

@Component({
  selector: 'app-necesidades-home',
  templateUrl: './necesidades-home.component.html',
  styleUrls: ['./necesidades-home.component.scss']
})


export class NecesidadesHomeComponent implements OnInit, AfterViewInit {


  constructor(
      private necesidadService: NecesidadService,
      private fb: FormBuilder,
      private investigationLinesService: InvestigationLinesService,
      private investigationProgramService: InvestigationProgramService,
      private investigationSubProgramService: InvestigationSubProgramService,
      private updateNececidadesTableServiceService: UpdateNececidadesTableServiceService,
      private authService: AuthService,
  ) {
  }

  public LIST = 'Necesidades';
  public MESSAGE_LIST = 'A continuación podrá crear las necesidades de su unidad';
  public displayedColumnsNecesidades: string[] = ['selectedValue','name','programa', 'subprograma','lineasinv', 'descripcion', 'porque', 'acciones'];
  public necesidades: any;
  public name = '';
  public programa;
  public descripcion = '';
  public porque = '';
  public subprograma;
  public prioridad;
  public LinsIns;
  public lineasinv;
  public LinesIns= [];
  public ProgamIns= [];
  public ProgamSubIns= [];
  public gestorActiId;
  public centrosForm: FormGroup;
  public selectedValue = [];

  private userId;

  @ViewChild('clasificar') clasificar = new MatSort();
  dataSource = new MatTableDataSource;

  ngOnInit(): void {
    this.builder();
    this.getProgramss();
    this.authService.getUserRole().subscribe({
      next: data => {
        this.userId = data.user._id;                
      },
      error: error => {
        console.error('Error obteniendo informacion del usuario', error);
      }
    });

  }

  ngAfterViewInit() {
    this.dataSource.sort = this.clasificar;
    console.log(this.clasificar)};

  optionns = [
    {value: 'option-0', viewValue: '1'},
    {value: 'option-1', viewValue: '2'},
    {value: 'option-2', viewValue: '3'},
    {value: 'option-3', viewValue: '4'},
    {value: 'option-4', viewValue: '5'}
  ];



  public removeNecesidad(id: string): void {
    this.necesidadService.removeUnidad(id)
        .pipe(finalize(() => this.updateNececidadesTableServiceService.updateTable()))
        .subscribe(nuevoCentro => {});
  }

  public addNecesidad(): void {    
    
    if (this.name && this.descripcion && this.porque && this.lineasinv && this.programa && this.subprograma && this.selectedValue) {
      this.necesidadService.createNecesidad(this.name, this.descripcion, this.porque, this.lineasinv, this.programa, this.subprograma, this.selectedValue, this.userId )
          .pipe(finalize(() => this.updateNececidadesTableServiceService.updateTable()))
          .subscribe(nuevoCentro => {
              this.name = '';
              this.descripcion = '';
              this.porque = '';
              this.programa = undefined;
              this.subprograma = undefined;
              this.lineasinv = undefined;
              this.selectedValue = undefined;

          });
    }
  }

  private builder(): void {
    this.centrosForm = this.fb.group({
      name: new FormControl(''),
      descripcion: new FormControl(''),
      porque: new FormControl(''),
      programa: new FormControl(''),
      subprograma: new FormControl(''),
      lineasinv: new FormControl(''),
      selectedValue: new FormControl(''),
    });
  }

//   private getProgramss(): void{
//     this.investigationProgramService.getAll()
//         .subscribe(invPrograms => {
//             this.ProgamIns = [];
//             invPrograms.map(invProgram => {
//               if (invProgram.descr){
//                   this.ProgamIns.push(invProgram);
//               }
//             });
//         });
//     this.investigationSubProgramService.getAll()
//         .subscribe(invSubPrograms => {
//             this.ProgamSubIns = [];
//             invSubPrograms.map(invSubProgram => {
//               if (invSubProgram.descr){
//                   this.ProgamSubIns.push(invSubProgram);
//               }
//             });
//         });

// /* Getting all the lines of investigation from the database and pushing them to the array LinsIns. */
//     this.investigationLinesService.getAll()
//         .subscribe(invLines => {
//             this.LinsIns = [];
//             invLines.map(invLine => {
//               if (invLine.descr){
//                   this.LinsIns.push(invLine);
//               }
//             });
//         });

//   }

private getProgramss(): void {
  // Utilizamos Sets para evitar duplicados
  const uniqueDescrs = new Set<string>();

  this.investigationProgramService.getAll().subscribe(invPrograms => {
    this.ProgamIns = [];
    invPrograms.forEach(invProgram => {
      if (invProgram.descr && !uniqueDescrs.has(invProgram.descr)) {
        uniqueDescrs.add(invProgram.descr);
        this.ProgamIns.push(invProgram);
      }
    });
  });

  this.investigationSubProgramService.getAll().subscribe(invSubPrograms => {
    this.ProgamSubIns = [];
    invSubPrograms.forEach(invSubProgram => {
      if (invSubProgram.descr && !uniqueDescrs.has(invSubProgram.descr)) {
        uniqueDescrs.add(invSubProgram.descr);
        this.ProgamSubIns.push(invSubProgram);
      }
    });
  });

  this.investigationLinesService.getAll().subscribe(invLines => {
    this.LinsIns = [];
    invLines.forEach(invLine => {
      if (invLine.descr && !uniqueDescrs.has(invLine.descr)) {
        uniqueDescrs.add(invLine.descr);
        this.LinsIns.push(invLine);
      }
    });
  });
}


}
