import { Component, OnInit, Inject } from '@angular/core';
import { MatDialog, MAT_DIALOG_DATA } from '@angular/material/dialog';

export interface Sumas {
  sumaT: number,
  suma: number[];
}

export interface PeriodicElement {
  id: Number,
  institucion: string;
  efectivo: number;
  especie: number;
}

@Component({
  selector: 'app-detalle-rubro',
  templateUrl: './detalle-rubro.component.html',
  styleUrls: ['./detalle-rubro.component.scss']
})
export class DetalleRubroComponent implements OnInit {

  constructor(@Inject(MAT_DIALOG_DATA) public data: DetalleRubroData,
              public dialog: MatDialog
  ) { }

  sisInfo = 4;
  sisNum = 123;
  Complet = false;

  Perfil: any;
  entid: any;
  aux: any;
  
  val = false;
  Entidad = [];
  //dataSourceRubro = [];
  dataSourceRubro: any[] = [];
  //entidadesAux = [];
  entidadesAux: string[] = [];
  ArraySumas!: Sumas;
  displayedColumnsRubro: string[] = ["NombreRubro",'Descripcion','rubros'];


  ngOnInit(): void {
    this.dataSourceRubro = JSON.parse(localStorage.getItem("AgregarDetallesRubros")||'[]')
    if(this.data.MosC){
      this.dataSourceRubro = this.data.Rubro || [];
    }
    this.dataSourceRubro.forEach(element => {
      if(element.idRubro == this.data.id){
        this.aux = element
      }
    });
    this.Entidad = JSON.parse(localStorage.getItem("Entidades")||'[]');
    if(this.Entidad != null){
      this.Entidad.forEach((element :any) => {        
        this.entidadesAux.push(element.Institucion);
      });
    }
    if(this.aux.NombreRubro == "Personal Cientifico"){
      this.val = true;
    }
    this.Perfil = this.aux;
    this.entid = this.entidadesAux;
    this.dataSourceRubro = this.aux.EntidadesCostos;
    this.sumas(this.dataSourceRubro)
  }

  sumas(datos: any[]){
    let aux: number[] = []
    let suma;
    let sumaT = 0;
    datos.forEach(element => {
      suma = parseInt(element.efectivo) + parseInt(element.especie);
      sumaT = sumaT + suma;
      aux.push(suma);
    });
    this.ArraySumas =({
      sumaT:sumaT,
      suma:aux
    })
  }



}

export interface DetalleRubroData {
  id: string;
  MosC?: boolean,
  Rubro?: any[]
}
