import {Component, OnInit} from '@angular/core';
import {FormGroup, FormBuilder, FormControl, Validators} from '@angular/forms';
import {SaveStateService} from 'src/app/core/services/saveStateService/save-state.service';
import {StateInterface} from 'src/app/core/services/saveStateService/StateInterface';

@Component({
    selector: 'app-objetivos',
    templateUrl: './objetivos.component.html',
    styleUrls: ['../../detalles-generales.component.scss']
})
export class ObjetivosComponent implements OnInit {
    objetivoGeneral!: string | undefined;
    objetivoEspecificos!: FormGroup;
    displayedColumns: string[] = ['descripcion', 'acciones'];
    dataSource: any[] = [];

    private state!: StateInterface;

    public showObjetivoGeneral = false;

    constructor(public obj: FormBuilder, private saveStateService: SaveStateService) {
    }

    ngOnInit(): void {
        this.initializeData();
        this.builder();
        this.getItem();
    }

    private initializeData(): void {
        const state = this.saveStateService.getState();
        if (state?.cuartoPaso) {
            this.state = state;
        } else {
            this.state = {
                ...state,
                cuartoPaso: {
                    objetivo: {
                        objetivosEspecificos: [],
                        objetivoGeneral: ''
                    }
                }
            };
        }
    }


    getItem(): void {
        if (this.state.cuartoPaso?.objetivo) {
            this.objetivoGeneral = this.state.cuartoPaso.objetivo.objetivoGeneral;
            this.dataSource = this.state.cuartoPaso.objetivo.objetivosEspecificos 
            ? [...this.state.cuartoPaso.objetivo.objetivosEspecificos] 
            : [];
            this.updateState();
        }
    }
   

    builder(): void {
        this.objetivoEspecificos = this.obj.group({
            descr: new FormControl('', []),
        });
    }

    modificandoObjetivo(): void {
        this.showObjetivoGeneral = false;
    }

    agregarObjGnral(): void {
        if (this.objetivoGeneral) {
            this.state.cuartoPaso = this.state.cuartoPaso || {};
            this.state.cuartoPaso.objetivo = this.state.cuartoPaso.objetivo || {};
            this.state.cuartoPaso.objetivo.objetivoGeneral = this.objetivoGeneral;
            this.showObjetivoGeneral = true;
            this.updateState();
        }
    }
    

    agregarObjEsp(): void {
        if (this.state.cuartoPaso && this.state.cuartoPaso.objetivo && this.state.cuartoPaso.objetivo.objetivosEspecificos) {
            this.state.cuartoPaso.objetivo.objetivosEspecificos.push(this.objetivoEspecificos.value);
            this.objetivoEspecificos.controls['descr'].setValue('');
            this.getItem();
        } else {
            console.log('error en objetivos.components al agregar objEsp');
            // Aquí puedes manejar el caso en que alguna de las propiedades sea undefined, si es necesario.
        }
    }
    
    deleteobj(obj:any): void {
        if (this.state.cuartoPaso && this.state.cuartoPaso.objetivo && this.state.cuartoPaso.objetivo.objetivosEspecificos) {
            this.state.cuartoPaso.objetivo.objetivosEspecificos = 
                this.state.cuartoPaso.objetivo.objetivosEspecificos.filter(objetivo => objetivo.descr !== obj.descr);
            this.getItem();
        }
    }
    

    private updateState(): void {
        this.state = {
            ...this.saveStateService.getState(),
            cuartoPaso: this.state.cuartoPaso
        };
        this.saveStateService.setState(this.state);
    }
}

