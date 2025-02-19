import { Component,Inject, OnInit, ViewEncapsulation } from '@angular/core';
//import jsPDF from 'jspdf';
import { jsPDF } from "jspdf";
//import 'jspdf-autotable';
import html2canvas from 'html2canvas';
import {MAT_DIALOG_DATA, MatDialog, MatDialogRef} from '@angular/material/dialog';
import {finalize} from 'rxjs/operators';
import html2pdf from 'html2pdf.js';
import { SucessDialogComponent } from '../../../partials/Dialog/sucess-dialog/sucess-dialog.component';

//para el proyecto
import { ProyectoService } from 'src/app/core/services/proyectos.service';
// para traer el listado de rubros
import { RubrosService } from 'src/app/core/services/rubros.service';
// para traer las firmas
import { FirmasService } from 'src/app/core/services/firmas.service';
// para traer los cronogramas
import { CronogramasService } from 'src/app/core/services/cronogramas.service';

import { Firma, EquipoInvestigacion,ProductoEsperado, Entidad,Planteamiento, ObjEspecifico, Bibliografia, Riesgo,Actividad, palabraClaves, Grupo,AgregarDetallesRubros} from 'src/app/shared/interfaces/proyecto.interface';
import {MetodologiaObjetivo} from 'src/app/shared/interfaces/state.interface';
import { Rubro } from 'src/app/shared/interfaces/rubro.interface';
import { FirmaInt } from 'src/app/shared/interfaces/firma.interface';

@Component({
  selector: 'app-vista-formulacion',
  templateUrl: './vista-formulacion.component.html',
  styleUrls: ['./vista-formulacion.component.scss'],
  
})
export class VistaFormulacionComponent implements OnInit {


  constructor(
    @Inject(MAT_DIALOG_DATA) public data: VistaFormulacionData,
    private projectService: ProyectoService,
    public dialog: MatDialog,
    private cronogramaService: CronogramasService,
    private firmaService: FirmasService,
    private projectEntryService: RubrosService,
    public dialogRef: MatDialogRef<VistaFormulacionComponent>) {
}

    public nombreProyecto: string = '';
    public linea: string = '';
    public programa: string = '';
    public subprograma: string = '';
    public tipoInvestigacion: string = '';
    public avala: string = '';
    public lugar: string = '';
    public duracion: number=0;
    public gestor: string = '';
    public email: string = '';
    public telefonoGestor: number=0;
    public comandante: string = '';
    public ComandanteCorreo: string = '';
    public ComandanteNumber: string = '';
    public dataSourceRubro:AgregarDetallesRubros[] = [];
    public entidades: Entidad[] = [];
    public planteamiento: Planteamiento[] = [];
    public objetivoGeneral: string = '';
    public equipoInvestigacion:EquipoInvestigacion[] = [];
    public unidadDependencia: string = '';
    public objetivosEspecificos: ObjEspecifico[]= [];
    public resumen: string = '';    
    public marcoConceptual: string = '';
    public estadoArte: string = '';
    public resultadosPrevios: string = '';
    public resultadosEsperados: string = '';
    public metodologia: string = '';
    public impactoAmbiental: string = '';
    public bibliografias: Bibliografia[]= [];
    public Valores = [];
    public RvlrresultPrevios = 0;
    public grupos:Grupo[]=[];
    public productosEsperados:ProductoEsperado [] = [];
    public totalDelProyecto = 0;
    public listaDeMetodologia: MetodologiaObjetivo[] = [];
    public firmaInvestigador:FirmaInt[] = [];
    public firmaInvestigadorPrincipal:FirmaInt[] = [];
    public firmaInvestigador_finalizar:FirmaInt[] = [];
    public firmaInvestigadorPrincipal_finalizar:FirmaInt[] = [];
    public firmaGestorActi:FirmaInt[] = [];
    public firmaComandante:FirmaInt[] = [];
    public firmaGestorActi_finalizar:FirmaInt[] = [];
    public firmaComandante_finalizar:FirmaInt[] = [];
    public fechaFirmaInvestigador!:Date;
    public fechaFirmaInvestigadorPrincipal!:Date;
    public fechaFirmaGestorActi!:Date;
    public fechaFirmaComandante!:Date;
    public fechaFirmaInvestigador_finalizar!:Date;
    public fechaFirmaInvestigadorPrincipal_finalizar!:Date;
    public fechaFirmaGestorActi_finalizar!:Date;
    public fechaFirmaComandante_finalizar!:Date;
    public pregunta: string='';
    public date:String='';
    public centroDeInvestigacion: string='';
    public convocatoriaId: string='';
    public modelo: string='';
    public palabrasClave : palabraClaves[] = [];
    public rubroOpcion: Rubro[] = [];
    public riesgos: Riesgo[] = [];
    public listaDeActividades: Actividad[] = [];
    public firmas : Firma [] = [];
    public firmas_finalizar: Firma [] = [];
    public listaDeRubros : ListaRubro[] = [];
    public totalAdvance = 0;
    public LIMIT_RUBROS = 2;
    public FECHA_FIRMA = 'Fecha de firma: ';

    public displayedColumns: string[] = ['Grado', 'Nombres', 'Apellidos', 'Cargo', 'Dedicacion', 'Grupo'];



  ngOnInit(): void {
    this.getAll();
  }

  public getAll(): void {
    this.projectService.getById(this.data.idProyecto)
        .pipe(finalize(() => {
            this.getCronograma();
            this.getRubroOpcion();
            this.getTotalAmount();
            this.getFirmas();
        }))
        .subscribe(r => {
            this.convocatoriaId = r.Proyecto.Convocatoria._id,
            this.nombreProyecto = r.Proyecto.iniciarProyecto[0].nombreProyecto;
            this.centroDeInvestigacion = r.Proyecto.iniciarProyecto[0].centroDeInvestigacion;
            this.linea = r.Proyecto.iniciarProyecto[0].linea;
            this.modelo = r.Proyecto.iniciarProyecto[0].modelo;
            this.grupos = r.Proyecto.grupos;
            this.date = r.Proyecto.date;
            this.firmas = r.Proyecto.firmas,
            this.firmas_finalizar = r.Proyecto.firmas_finalizar,
            this.programa = r.Proyecto.iniciarProyecto[0].programa;
            this.subprograma = r.Proyecto.iniciarProyecto[0].subprograma;
            this.tipoInvestigacion = 'N/A';
            this.avala = r.Proyecto.iniciarProyecto[0].avala;
            this.lugar = r.Proyecto.iniciarProyecto[0].lugar;
            this.duracion = r.Proyecto.iniciarProyecto[0].duracion;
            this.gestor = r.Proyecto.iniciarProyecto[0].gestor;
            this.email = r.Proyecto.iniciarProyecto[0].email;
            this.telefonoGestor = r.Proyecto.iniciarProyecto[0].telefonoGestor;
            this.comandante = r.Proyecto.iniciarProyecto[0].comandante.profile.names + ' ' + r.Proyecto.iniciarProyecto[0].comandante.profile.surname;
            this.ComandanteCorreo = r.Proyecto.iniciarProyecto[0].comandante.email;
            this.ComandanteNumber = r.Proyecto.iniciarProyecto[0].comandante.phoneNumber;
            this.unidadDependencia = r.Proyecto.iniciarProyecto[0].dependencia;
            this.equipoInvestigacion = r.Proyecto.EquipoInvestigaciones;
            this.objetivoGeneral = r.Proyecto.objetivoGeneral;
            this.objetivosEspecificos = r.Proyecto.objetivosEspecificos;
            this.resumen = r.Proyecto.resumen;
            this.palabrasClave = r.Proyecto.palabraClaves;
            this.marcoConceptual = r.Proyecto.marcoConceptual;
            this.estadoArte = r.Proyecto.estadoArte;
            this.resultadosPrevios = r.Proyecto.resultadosPrevios;
            this.resultadosEsperados = r.Proyecto.resultadosEsperados;
            this.metodologia = r.Proyecto.metodologia;
            this.impactoAmbiental = r.Proyecto.informaciones[0].impacto;
            this.pregunta = r.Proyecto.informaciones[0].pregunta;
            this.bibliografias = r.Proyecto.bibliografias;
            this.productosEsperados = [...r.Proyecto.productosEsperados];
            this.dataSourceRubro = r.Proyecto.AgregarDetallesRubros;
            this.entidades = r.Proyecto.Entidades;
            this.planteamiento = r.Proyecto.planteamiento;
            this.riesgos = r.Proyecto.riesgos ? r.Proyecto.riesgos : [];
        });
  }

  private getRubroOpcion(): void {
    this.projectEntryService.getIdConv(this.convocatoriaId)
        .pipe(finalize(() => this.createRubroObject()))
        .subscribe(response => {
            response.forEach((element: Rubro) => {
                this.rubroOpcion.push(element);
            });
        });
  }

  private getCronograma(): void {
    const listaDeMetodologia: MetodologiaObjetivo[] = [];
    this.objetivosEspecificos.map(obj => {
        const {descr: objetivo} = obj;
        listaDeMetodologia.push({
            objetivo,
            actividades: []
        });
    });

    this.cronogramaService.getByProjectId(this.data.idProyecto)
        .pipe(finalize(() => this.calculateTotalAdvance()))
        .subscribe(response => {
            // @ts-ignore
            this.listaDeActividades = response.cronogramas.actividades;
            response.cronogramas.actividades.map(actividadActual => {
                listaDeMetodologia.map(metodologia => {
                    if (metodologia.objetivo === actividadActual.objetivo) {
                        metodologia.actividades.push(actividadActual.nombreAct);
                    }
                });
                this.listaDeMetodologia = listaDeMetodologia;
            });
        });
}

private calculateTotalAdvance(): void {
  let count = 0;
  let totalPercentage = 0;
  this.listaDeActividades.map(activity => {
      activity.subActividad.map(subActividad => {
          count += 1;
          totalPercentage += this.calculateAdvance(String(subActividad.fechaInicio), String(subActividad.fechaFinal));
      });
  });
  const total = 100 * count;
  this.totalAdvance = totalPercentage * 100 / total;
}

public calculateAdvance(firstDate: string, secondDate: string): number {
  const startDate = new Date(firstDate);
  const endDate = new Date(secondDate);
  const today = new Date();

  if (startDate > today) {
      return 0;
  }

  if (endDate < today) {
      return 100;
  }

  if (startDate < today && today < endDate) {
      const totalDays = Math.ceil((endDate.getTime() - startDate.getTime()) / (1000 * 3600 * 24));
      const actualDay = Math.ceil((today.getTime() - startDate.getTime()) / (1000 * 3600 * 24));
      return Math.ceil((actualDay * 100) / totalDays);
  }
  return 0;
}

private createRubroObject(): void {
  this.rubroOpcion.forEach((rubro) => {
      this.entidades.forEach((entidad: Entidad) => {
          const efectivo = this.getAmount(entidad.nombre, 'Efectivo', rubro.descr);
          const especie = this.getAmount(entidad.nombre, 'Especie', rubro.descr);
          const hasRubro = this.listaDeRubros.find(rubroSeleccionado => rubroSeleccionado.nombre === rubro.descr);
          if (!hasRubro && (efectivo || especie)) {
              this.listaDeRubros.push({entidad, efectivo, especie, nombre: rubro.descr});
          }
      });
  });
}

public getAmount(entidad: string, tipoDeRubro: string, nombreDeRubro: string): number {
  const rubroActualTemporal = this.dataSourceRubro
      .filter(rubro => rubro.entidad === entidad && rubro.tipoDeRubro === tipoDeRubro && rubro.NombreRubro === nombreDeRubro);
  let rubroActual = 0;
  rubroActualTemporal.map(rubro => rubroActual += rubro.EntidadesCostos);
  if (rubroActual) {
      return rubroActual;
  } else {
      return 0;
  }
}

public getTotalAmount(): void {
  this.dataSourceRubro.map(rubro => this.totalDelProyecto = this.totalDelProyecto + rubro.EntidadesCostos);
}

private getFirmas(): void {
  this.firmas.map(firma => {
      if (firma.name === 'Investigador' && firma.status) {
          this.getFirma(firma.idQuienFirma, 'Investigador', firma.date);
      }
      if (firma.name === 'Investigador Principal' && firma.status) {
          this.getFirma(firma.idQuienFirma, 'Investigador Principal', firma.date);
      }
      if (firma.name === 'Comandante' && firma.status) {
          this.getFirma(firma.idQuienFirma, 'Comandante', firma.date);
      }
      if (firma.name === 'GestorACTI' && firma.status) {
          this.getFirma(firma.idQuienFirma, 'GestorACTI', firma.date);
      }
  });
  this.firmas_finalizar.map(firma => {
      if (firma.name === 'Investigador' && firma.status) {
          this.getFirma(firma.idQuienFirma, 'Investigador_finalizar', firma.date);
      }
      if (firma.name === 'Investigador Principal' && firma.status) {
          this.getFirma(firma.idQuienFirma, 'Investigador Principal_finalizar', firma.date);
      }
      if (firma.name === 'Comandante' && firma.status) {
          this.getFirma(firma.idQuienFirma, 'Comandante_finalizar', firma.date);
      }
      if (firma.name === 'GestorACTI' && firma.status) {
          this.getFirma(firma.idQuienFirma, 'GestorACTI_finalizar', firma.date);
      }
  });
}

private getFirma(userId: string, tipo: string, fecha: Date): void {
  this.firmaService.getFirma2(userId).subscribe({
    next: response => {
      switch(tipo) {
        case 'Investigador':
          this.firmaInvestigador = response.firma;
          this.fechaFirmaInvestigador = fecha;
          break;
        case 'Investigador_finalizar':
          this.firmaInvestigador_finalizar = response.firma;
          this.fechaFirmaInvestigador_finalizar = fecha;
          break;
        case 'Investigador Principal':
          this.firmaInvestigadorPrincipal = response.firma;
          this.fechaFirmaInvestigadorPrincipal = fecha;
          break;
        case 'Investigador Principal_finalizar':
          this.firmaInvestigadorPrincipal_finalizar = response.firma;
          this.fechaFirmaInvestigadorPrincipal_finalizar = fecha;        
          break;
        case 'Comandante':
          this.firmaComandante = response.firma;
          this.fechaFirmaComandante = fecha;                  
          break;
        case 'Comandante_finalizar':          
          this.firmaComandante_finalizar = response.firma;
          this.fechaFirmaComandante_finalizar = fecha;
          break;
        case 'GestorACTI':    
          this.firmaGestorActi = response.firma;
          this.fechaFirmaGestorActi = fecha;      
          break;
        case 'GestorACTI_finalizar':
          this.firmaGestorActi_finalizar = response.firma;
          this.fechaFirmaGestorActi_finalizar = fecha;
          break;            
      }
    },
    error: error => console.log('error>>> ', error)
  });
}

public calculateRoiIndicator(): string {
  let total = 0;
  if (this.planteamiento && this.planteamiento.length > 0) {
      const {inversion, utilidad} = this.planteamiento[0];
      total = ((utilidad - inversion) / inversion) * 100;
  }
  return `ROI = ${total}%`;
}

public getProductosEsperados(subActividadNombre: string): string {
  const productoEsperado = this.productosEsperados.find(producto => producto.subActividad === subActividadNombre);
  return productoEsperado ? productoEsperado.tipoProducto : '---';
}

public calculatePercentageByEntity(entidad:string): string {
  const newList = this.listaDeRubros.filter(rubro => rubro.entidad.nombre === entidad);
  const total = newList.reduce((acc, actual) => {
      return acc + actual.efectivo + actual.especie;
  }, 0);
  const percentage = ((total * 100) / this.totalDelProyecto).toFixed(2);
  return `${percentage} %`;
}

public getTotalSubTypeAmount(entidad: string, tipoDeRubro: string): number {
  let total = 0;
  this.dataSourceRubro.map(rubro => {
      if (rubro.tipoDeRubro === tipoDeRubro && rubro.entidad === entidad) {
          total = total + rubro.EntidadesCostos;
      }
  });
  return total;
}

public calculatePercentage(name:string): string {
  const newList = this.listaDeRubros.filter(rubro => rubro.nombre === name);
  const total = newList.reduce((acc, actual) => {
      return acc + actual.efectivo + actual.especie;
  }, 0);
  const percentage = ((total * 100) / this.totalDelProyecto).toFixed(2);
  return `${percentage} %`;
}

downloadPDF(): void {
  const dialogRef = this.dialog.open(SucessDialogComponent, {
      ariaLabel: `Se va a descarga el reporte en un momento`,
      role: 'alertdialog',
      autoFocus: false,
      data: {
          icono: 'done',
          severidad: 'dialog-sucess',
          encabezado: `Descargando Reporte`,
          descripcion: `Se va a descarga el reporte en un momento`
      }
  });
  dialogRef.afterClosed().subscribe(result => {

  });
  //============================================================================
  const data = document.getElementById('PROYECTPDF');
  const documentosAnexos = document.getElementById('DocumentosAnexos');
  let contentDataURL2: string;

  if (documentosAnexos) {
      html2canvas(documentosAnexos).then( (canvas) => {
          contentDataURL2 = canvas.toDataURL('image/png', 10);
      });
  }

  if(data) 
  {
        // Configuración para html2pdf
    const opt = {
      margin: [10, 10, 10, 10],
      filename: 'FormulacionDeProyecto.pdf',
      image: { type: 'jpeg', quality: 0.98 },
      html2canvas: { scale: 2 },
      jsPDF: { unit: 'mm', format: 'a4', orientation: 'portrait' },
    };

    // Crear PDF y guardar
    html2pdf().set(opt).from(data).save();
  
  
  }
}
public closeModal(): void {
  this.dialogRef.close(false);
}

}
export interface VistaFormulacionData {
  idProyecto: string;
  evaluar: boolean;
  valor: any;
  Evaluado: boolean;
}

interface ListaRubro {
  entidad: Entidad;
  efectivo: number;
  especie: number;
  nombre: string;
}
