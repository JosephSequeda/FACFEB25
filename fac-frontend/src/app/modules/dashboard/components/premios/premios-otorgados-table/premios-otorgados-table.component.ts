import {  
  AfterViewInit,
  Component,
  OnInit,
  ViewChild,
} from "@angular/core";

import { MatSort } from "@angular/material/sort";
import { MatTableDataSource } from "@angular/material/table";

import { FormBuilder, FormControl, FormGroup } from '@angular/forms';

import { OtorgarPremioInvestigadorService } from "src/app/core/services/otorgar-premio-investigador";


@Component({
  selector: 'app-premios-otorgados-table',
  templateUrl: './premios-otorgados-table.component.html',
  styleUrls: ['./premios-otorgados-table.component.scss']
})

export class PremiosOtorgadosTableComponent implements OnInit, AfterViewInit {  
  dataSource = new MatTableDataSource();
  @ViewChild("clasificar") clasificar = new MatSort();
  public displayedColumns2: string[] = [
    "investigador",
    "premio",
    "merito",
    "fecha",
  ];

  public formPremiacion: FormGroup;
  public hayInvestigadores = false;
  public investigador_premiado;  

  constructor(    
    private fb: FormBuilder,    
    private OtorgarPremioInvestigadorService: OtorgarPremioInvestigadorService,
    ){
      this.getInvestigadoresPostulados();
      this.builder();
    }

  ngOnInit(): void {
  }

  ngAfterViewInit() {
    this.dataSource.sort = this.clasificar;
  }

  applyFilter(filterValue: string) {
    this.dataSource.filter = filterValue.trim().toLowerCase();
  }

  metodobasura(){

  }

  private getInvestigadoresPostulados(){
    this.hayInvestigadores = false;
    this.OtorgarPremioInvestigadorService.getPremiados().subscribe(premiados=>{
      if(premiados.length>0){
        this.hayInvestigadores = true;
        //console.log("hay premiados");
      }
      this.dataSource = premiados;
      //console.log(premiados); //BORRAR
    });

    // this.premiosInvService.getPostulados().subscribe(postulados=>{
    //   this.dataSource = postulados;
    // });

  }

  openModalEncuesta(investigador){
    this.investigador_premiado = investigador;
  }

  // AUN NO LOS USO --------------
  obtenerProyecto(){
    //return this.proyectoService.getById(this.id_pr_finalizar).toPromise();
  }

  async metodoActualizarProyectoFinalizar(){
    //const proyectoFinalizar = await this.obtenerProyecto();
  }
  //-------------------------------

  //Construir formulario, se deben parecer los campos
  private builder(): void {
    this.formPremiacion = this.fb.group({
      premio: new FormControl(''),
      merito: new FormControl(''),
    });
  }
}