import {Component, OnInit} from '@angular/core';
import { ProjectService } from 'src/app/core/services/project.service';
import {ActivatedRoute} from '@angular/router';
import { AgregarDetallesRubros } from 'src/app/shared/models/project.model';
import { Actividad } from 'src/app/core/services/saveStateService/StateInterface';
import {finalize} from 'rxjs/operators';
import { cronogramaService } from 'src/app/core/services/cronograma.service';
import { bienesService } from 'src/app/core/services/bienes.service';



@Component({
    selector: 'app-estadisticas',
    templateUrl: './estadisticas.component.html',
    styleUrls: ['./estadisticas.component.scss']
})
export class EstadisticasComponent implements OnInit {

    public rubros: AgregarDetallesRubros[] = [];
    public cronograma: Actividad[];
    public projectName = '';
    public projectObjective = '';
    public initialDate;
    public finalDate;
    public principal = '';
    public fechaDeInicio = '';
    public duracion = 0;

    public DATA_COUNT = 7;
    public NUMBER_CFG = {count: this.DATA_COUNT, min: -100, max: 100};
    public labels = '123';

    public chartData = [];
    public chartActividad = [];

    public cronogramaCompleto;
    public cronogramaId: string;
    public actividadesChartConfigs: any[] = [];
    public chartConfig = {
        type: 'bar',
        data: {
          labels: ['EJECUCIÓN FINANCIERA'],
          datasets: []
        },
        options: {
          scales: {
            y: {
              beginAtZero: true
            }
          }
        },
      };


      public actividadesChartConfig={
        type: 'bar',
        data: {
            labels: ['EJECUCIÓN TECNICA'],
            datasets: [] 
        },
        options: {
            scales: {
              y: {
                beginAtZero: true
              }
            }
          },
    };      
    

    //private readonly FAC_NAME = 'Fuerza Aéroespacial Colombiana';
    private readonly FAC_NAME = 'Fuerza Aérea Colombiana';

    constructor(
        private rutaActivated: ActivatedRoute,
        private projectService: ProjectService,
        private cronogramaService: cronogramaService,
        private bienService: bienesService
    ) {
    }

    ngOnInit(): void {
        this.getProject();
        this.getActividades();
    }

    private getActividades(): void {
        const projectId = this.rutaActivated.snapshot.params['id'];
        this.cronogramaService.getByProject(projectId)
            .pipe(finalize(() => {
                this.showChartsActividad();
            }))
            .subscribe(response => {
                this.cronograma = response.cronogramas.actividades;
                this.cronogramaId = response.cronogramas._id;
                this.cronogramaCompleto = response;
            });
    }

    private getProject(): void {
        const projectId = this.rutaActivated.snapshot.params['id'];
        this.projectService.getById(projectId)
            .pipe(finalize(() => {
                this.calculateEndDate();
                this.showCharts();
            }))
            .subscribe(response => {
                const {Proyecto: project} = response;
                this.rubros = project.AgregarDetallesRubros;
                this.projectObjective = project.objetivoGeneral ? project.objetivoGeneral : 'Sin objetivo definido';
                this.projectName = project.iniciarProyecto[0].nombreProyecto;
                this.duracion = project.iniciarProyecto[0].duracion;
                this.fechaDeInicio = project.date;
                this.getPrincipal(project.EquipoInvestigaciones);
            });
    }

    private calculateEndDate(): void {
        if (this.fechaDeInicio) {
            const fechaDeInicioArray = this.fechaDeInicio.split('-');
            //console.log("Fecha Array: ", fechaDeInicioArray);
            //console.log("Duracion: ", this.duracion);
            const nuevaFecha = `${fechaDeInicioArray[1]}-${fechaDeInicioArray[0]}-${fechaDeInicioArray[2]}`;
            const endDate = new Date(nuevaFecha);
            endDate.setMonth(Number(fechaDeInicioArray[1]) - 1 + Number(this.duracion));
            //console.log("endDate: ", endDate.getFullYear()); //2023
            this.finalDate = `${endDate.getMonth() + 1}/${endDate.getDate()}/${endDate.getFullYear()}`;
            this.initialDate = `${fechaDeInicioArray[1]}/${fechaDeInicioArray[0]}/${fechaDeInicioArray[2]}`;
            //console.log("Fechas: ", this.initialDate, " // ", this.finalDate);
        }
    }

    private getPrincipal(investigadores): void {
        const principal = investigadores.find(inv => inv.cargo === 'Investigador principal');
        this.principal = principal ? `${principal.nombres} ${principal.apellido}` : 'Sin investigador principal';
    }

    private showCharts(): void {
        let presupuestoComprometido=0;
        let presupuestoTotal = 0;
        let presupuestoEjecutado = 0;
        let presupuestoFinanciado = 0;

        let presupuestoDisponible=0;


        this.rubros.forEach(rubro => {
            
            presupuestoFinanciado+= rubro.EntidadesCostos;

            if (rubro.entidad === this.FAC_NAME) {
                                                           

                presupuestoComprometido+= rubro.EntidadesCostos;
                

                rubro.listaRubros.forEach(lista => {
                    presupuestoEjecutado += lista.rubro;
                    
                });
            
                if (rubro.tipoDeRubro === 'Efectivo') {
                    presupuestoTotal += rubro.EntidadesCostos;                    
                }
            }
        });

        // obtenemos todos los bienes y servicios del proyecto

        this.bienService.getByProyecto(this.rutaActivated.snapshot.params['id']).subscribe(bienservicio => {
            
            // sumamos los valores estimados
            presupuestoComprometido+=bienservicio.valor_estimado;

        });

            //evaluamos quitando lo de ejecutado.
        presupuestoComprometido=presupuestoComprometido-presupuestoEjecutado;

        presupuestoDisponible=presupuestoFinanciado - presupuestoComprometido;
//(disponible = financiado - comprometido)

// ENVIAR NOTIFICACION PUEDE SER VIA EMAIL AL GESTOR, JEFE DE CENTRO Y AL DIRECTOR cuando se crea un bien/servicio 
// del proyecto


        this.chartConfig.data.datasets = [
            {
              data: [presupuestoFinanciado],
              backgroundColor: 'rgb(128,128,128)',
              borderColor: 'rgb(128,128,128)',
              label: '🏦 FINANCIADO'
            },
            {
              data: [presupuestoComprometido],
              backgroundColor: 'rgb(22, 68, 113)',
              borderColor: 'rgb(22, 68, 113)',
              label: '🗳️ COMPROMETIDO'
            },
            {
              data: [presupuestoEjecutado],
              backgroundColor: 'rgb(132, 151, 176)',
              borderColor: 'rgb(132, 151, 176)',
              label: '⚙️ EJECUTADO'
            },
            {
              data: [presupuestoDisponible],
              backgroundColor: 'rgb(141,182,0)',
              borderColor: 'rgb(141,182,0)',
              label: '✅ DISPONIBLE'
            }
          ];        
    }

    

    private showChartsActividad(): void {
        this.cronograma.forEach(crono => {
            if (crono.subActividad && crono.subActividad.length > 0) {
                const chartConfig = {
                    type: 'bar',
                    data: {
                        labels: [crono.nombreAct],
                        datasets: []
                    },
                    options: {
                        scales: {
                            y: {
                                beginAtZero: true
                            }
                        }
                    },
                };
    
                crono.subActividad.forEach(subAct => {
                    const estimado = this.calculateAdvance(subAct.fechaInicio.toString(), subAct.fechaFinal.toString());
                    const real = this.calculateAdvance(subAct.fechaInicio.toString(), subAct.fechaReal.toString());
    
                    const datasets = [
                        {
                            data: [estimado],
                            label: `📅 % Avance Estimado por Cronograma en: ${subAct.nombreSub}`,
                            backgroundColor: 'rgb(22, 68, 113)',
                            bordercolor: 'rgb(22, 68, 113)',
                            hoverBackgroundColor: 'rgb(22, 68, 113)',
                            hoverBorderColor: 'rgb(22, 68, 113)'
                        },
                        {
                            data: [real],
                            label: `⏱️ % Avance Real`,
                            backgroundColor: 'rgb(141,182,0',
                            bordercolor: 'rgb(141,182,0)',
                            hoverBackgroundColor: 'rgb(141,182,0)',
                            hoverBorderColor: 'rgb(141,182,0)'
                        }
                    ];
    
                    chartConfig.data.datasets.push(...datasets);
                });
    
                this.actividadesChartConfigs.push(chartConfig);
                this.calculatePercent();
            }
        });
    }
    
    
    
    
    private calculatePercent(): void {
        this.chartActividad.forEach(actividad => {

        });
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
    }
}
