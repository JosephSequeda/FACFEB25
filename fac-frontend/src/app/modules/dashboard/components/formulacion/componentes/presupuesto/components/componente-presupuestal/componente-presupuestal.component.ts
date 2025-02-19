import {Component, OnInit} from '@angular/core';
import {MatDialog} from '@angular/material/dialog';
import {FormGroup} from '@angular/forms';
import {ActivatedRoute} from '@angular/router';
import {finalize} from 'rxjs/operators';


import {AddDetalleRubroComponent, AddDetalleRubroData} from './add-detalle-rubro/add-detalle-rubro.component';
import {DialogAgregarComponent} from './dialog-agregar/dialog-agregar.component';
import {ProjectEntryService} from 'src/app/core/services/project-entry.service'
import {CommonSimpleModel} from 'src/app/shared/models/common-simple.model';
import {Entidad, PersonalCientifico, StateInterface} from 'src/app/core/services/saveStateService/StateInterface';
import {SaveStateService} from 'src/app/core/services/saveStateService/save-state.service';
import { EntidadService } from 'src/app/core/services/entidades.service';

@Component({
    selector: 'app-componente-presupuestal',
    templateUrl: './componente-presupuestal.component.html',
    styleUrls: ['../../presupuesto.component.scss']
})
export class ComponentePresupuestalComponent implements OnInit {

    //public dataSourceRubro = [];
    public dataSourceRubro: PersonalCientifico[] = [];
    public displayedColumnsRubro: string[] = ['NombreRubro', 'Descripcion', 'rubros'];
    public dataSource: Entidad[] = [];
    public rubro: CommonSimpleModel[] = [];
    public Convocatoria!: string;
    public iniciarProyecto!: FormGroup;
    public rub: string | undefined;
    public entid: string[] = [];
    public subtotales: { efectivo: number; especie: number; }[] = [];
    public acti: boolean = false;
    public displayedColumns: string[] = ['Institucion', 'NIT', 'Persona', 'acciones'];
    public mostrarRubros = true;

    public ENTIDAD_FAC: Entidad;
    public total = 0;
    public totalEfectivo = 0;
    public totalEspecie = 0;
    public state!: StateInterface;
    public listaDeRubros: { entidad: Entidad; efectivo: number; especie: number; nombre: string }[] = [];

    public ENTIDADES_LIMIT = 2;

    constructor(
        public dialog: MatDialog,
        private projectEntryService: ProjectEntryService,
        private rutaActiva: ActivatedRoute,
        private saveStateService: SaveStateService,
        private entidadService: EntidadService) {
    }

    ngOnInit(): void {
        this.entidadService.getEntidad().subscribe({
            next: data => {

                const entidadInfo = data.entidad;

                this.ENTIDAD_FAC = {
                    nombre: entidadInfo.nombre,
                    nit: entidadInfo.nit,
                    personaACargo: entidadInfo.personaACargo,
                    numeroDeContacto: entidadInfo.numeroDeContacto,
                    email: entidadInfo.email
                };               
                this.getAll();
                this.initializeData();
            },
            error: error => {
                console.error('Error al obtener la entidad:', error);
            }
        });
    }
    

    public limpiarDatos(): void {
        if (this.state.tercerPaso && this.state.tercerPaso.componentePresupuestal) {
            this.state.tercerPaso.componentePresupuestal.personalCientifico = [];
        }
        this.totalEfectivo = 0;
        this.totalEspecie = 0;
        this.total = 0;
        this.updateState();
    }
    

    public getAmount(entidad: string, tipoDeRubro: string, nombreDeRubro: string): number {
        const state = this.saveStateService.getState();
        if (!state || !state.tercerPaso || !state.tercerPaso.componentePresupuestal) {
            return 0;
        }
        const listaDeRubros = state.tercerPaso.componentePresupuestal.personalCientifico;
        if (!listaDeRubros || listaDeRubros.length === 0) {
            return 0;
        }
        const rubroActualTemporal = listaDeRubros
            .filter(rubro => rubro.entidad === entidad && rubro.tipoDeRubro === tipoDeRubro && rubro.NombreRubro === nombreDeRubro);
        let rubroActual = 0;
        rubroActualTemporal.map((rubro: PersonalCientifico) => rubroActual += rubro.EntidadesCostos);
        if (!rubroActual) {
            return 0;
        }
        return rubroActual;
    }
    

    public getTotalSubTypeAmount(entidad: string, tipoDeRubro: string): number {
        let total = 0;
        const state = this.saveStateService.getState();
        if (!state || !state.tercerPaso || !state.tercerPaso.componentePresupuestal) {
            return 0;
        }
        const listaDeRubros = state.tercerPaso.componentePresupuestal.personalCientifico;
        if (!listaDeRubros || listaDeRubros.length === 0) {
            return 0;
        }
        listaDeRubros.map((rubro: PersonalCientifico) => {
            if (rubro.tipoDeRubro === tipoDeRubro && rubro.entidad === entidad) {
                total = total + rubro.EntidadesCostos;
            }
        });
        return total;
    }
    

    public getTotalAmount(): void {
        const state = this.saveStateService.getState();
        if (!state || !state.tercerPaso || !state.tercerPaso.componentePresupuestal) {
            this.total = 0;
            return;
        }
        this.total = 0;
        const listaDeRubros = state.tercerPaso.componentePresupuestal.personalCientifico;
        if (listaDeRubros) {
            listaDeRubros.map((rubro: PersonalCientifico) => this.total = this.total + rubro.EntidadesCostos);
        }
    }
    

    private initializeData(): void {        
        const state = this.saveStateService.getState();
        if (state?.tercerPaso?.componentePresupuestal) {
            this.state = state;
            this.dataSource = this.state.tercerPaso?.componentePresupuestal?.entidades || [];
        } else {            
            this.state = {
                ...state,
                tercerPaso: {
                    componentePresupuestal: {
                        rubros: [],                        
                        entidades: [this.ENTIDAD_FAC],
                        personalCientifico: []
                    }
                }
            };
            
            this.dataSource = this.state.tercerPaso?.componentePresupuestal?.entidades|| [];
            this.updateState();
        }
    }
    
    public deleteEntidades(nit:any): void {
        if (this.state.tercerPaso?.componentePresupuestal) {
            this.state.tercerPaso.componentePresupuestal.entidades = this.dataSource.filter(entidad => entidad.nit !== nit);
            this.dataSource = this.state.tercerPaso.componentePresupuestal.entidades;
            this.updateState();
        }
    }


    public activar(): void {
        this.acti = true;
    }

    public agregarEntidad(): void {
        const dialogRef = this.dialog.open(DialogAgregarComponent, {});
        dialogRef.afterClosed()
            .subscribe(response => {
                if (response) {
                    this.state = this.saveStateService.getState();
                    
                    if (this.state.tercerPaso?.componentePresupuestal?.entidades) {
                        this.dataSource = [...this.state.tercerPaso.componentePresupuestal.entidades];
                        this.getAll();
                    }
                }
            });
    }    

    public addDetalleRubro(): void {
        this.acti = false;
        let id;
        let desc;
        let cons;
        let num = 0;
        this.rubro.forEach(element => {
            num = num + 1;
            if (element._id == this.rub) {
                id = element._id;
                desc = element.descr;
                cons = num;
            }
        });

        this.dialog.open(AddDetalleRubroComponent, {
            data: {
                id: id,
                desc: desc,
                cons: cons,
                Val: false
            }
        }).afterClosed().subscribe(response => {
            if (response) {
                this.getAll();
                this.updateDataSource();
                this.getTotalAmount();
            }
        });
    }

    private updateDataSource(): void {
        this.state = this.saveStateService.getState();
        this.dataSourceRubro = this.state.tercerPaso?.componentePresupuestal?.personalCientifico || [];
    }
    

    public getAll(): void {
        
        const cv = this.rutaActiva.snapshot.params;
        this.Convocatoria = cv['id'];
        
        // Definir el tipo explícito para estas variables
        const entidadesAux: string[] = [];
        const subTotalAux: { efectivo: number, especie: number }[] = [];
        
        this.rubro = [];
        if (this.rubro.length === 0) {
            this.projectEntryService.getIdConv(this.Convocatoria)
                .pipe(finalize(() => this.createRubroObject()))
                .subscribe(response => {
                    // Aquí estoy suponiendo que 'element' es del tipo de elementos que tiene 'this.rubro'.
                    // Ajusta el tipo si esta suposición no es correcta.
                    response.forEach((element: CommonSimpleModel) => {
                        this.rubro.push(element);
                    });
                });
        } else {
            this.createRubroObject();
        }
        if (this.dataSource != null) {
            this.dataSource.forEach((element: Entidad) => {
                if (element.nombre) {  // verifica que nombre no sea undefined
                    entidadesAux.push(element.nombre);
                    subTotalAux.push({ efectivo: 0, especie: 0 });
                }
            });
        }
        
        this.entid = entidadesAux;
        this.subtotales = subTotalAux;
    }
    

    private createRubroObject(): void {
        this.listaDeRubros = [];
        this.rubro.forEach(rubro => {
            this.dataSource.forEach(entidad => {                            
                if (entidad.nombre && rubro.descr) 
                {
                    const efectivo = this.getAmount(entidad.nombre, 'Efectivo', rubro.descr);
                    const especie = this.getAmount(entidad.nombre, 'Especie', rubro.descr);
                    const hasRubro = this.listaDeRubros.find(rubroSeleccionado => rubroSeleccionado.nombre === rubro.descr);                                               
                    if (!hasRubro) {
                        this.listaDeRubros.push({entidad, efectivo, especie, nombre: rubro.descr});
                    }
                }
            });
        });
    }

    private updateState(): void {
        
        this.state = {
            ...this.saveStateService.getState(),
            tercerPaso: this.state.tercerPaso
        };
        this.saveStateService.setState(this.state);
    }
}
