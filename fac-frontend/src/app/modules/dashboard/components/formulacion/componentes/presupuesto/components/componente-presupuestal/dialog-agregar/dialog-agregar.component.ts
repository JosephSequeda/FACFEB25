import {Component, OnInit} from '@angular/core';
import {MatDialog, MatDialogRef} from '@angular/material/dialog';
import {FormBuilder, FormControl, FormGroup, Validators} from '@angular/forms';
import {SaveStateService} from 'src/app/core/services/saveStateService/save-state.service';
import {Entidad, StateInterface} from 'src/app/core/services/saveStateService/StateInterface';


@Component({
    selector: 'app-dialog-agregar',
    templateUrl: './dialog-agregar.component.html',
    styleUrls: ['./dialog-agregar.component.scss']
})
export class DialogAgregarComponent implements OnInit {

    public Entidad!: FormGroup;
    public valid: boolean = false;

    private state!: StateInterface;
    private entidades: Entidad[] = [];

    constructor(
        public dialog: MatDialog,
        private form: FormBuilder,
        private saveStateService: SaveStateService,
        public dialogRef: MatDialogRef<DialogAgregarComponent>) {
    }

    ngOnInit(): void {
        this.builder();
        const state = this.saveStateService.getState();
        if (state?.tercerPaso) {
            this.state = state;
            this.entidades = this.state?.tercerPaso?.componentePresupuestal?.entidades
                ? this.state?.tercerPaso?.componentePresupuestal?.entidades
                : [];
        } else {
            this.state = {
                ...state,
                tercerPaso: {
                    componentePresupuestal: {
                        rubros: [],
                        entidades: [],
                        personalCientifico: []
                    }
                }
            };
        }
    }

    public agregarEntidad(): void {
        if (this.Entidad.value.correo === this.Entidad.value.correo2) {
            const nuevaEntidad: Entidad = {
                nombre: this.Entidad.value.Institucion,
                nit: this.Entidad.value.Nit,
                personaACargo: this.Entidad.value.Persona,
                numeroDeContacto: this.Entidad.value.numero,
                email: this.Entidad.value.correo
            };
            this.entidades.push(nuevaEntidad);
            this.updateState();
            this.dialogRef.close(true);
        } else {
            this.valid = true;
        }
    }

    private builder(): void {
        this.Entidad = this.form.group({
            Institucion: new FormControl('', [Validators.required]),
            Nit: new FormControl('', [Validators.required]),
            Persona: new FormControl('', [Validators.required]),
            numero: new FormControl('', [Validators.required]),
            correo: new FormControl('', [Validators.required, Validators.email]),
            correo2: new FormControl('', [Validators.required, Validators.email]),
        });
    }

    public closeAlert(): void {
        this.valid = false;
    }

    private updateState(): void {
        if (this.state.tercerPaso && this.state.tercerPaso.componentePresupuestal) {
            this.state.tercerPaso.componentePresupuestal.entidades = this.entidades;
            this.saveStateService.setState(this.state);
        } else {
            // Aquí puedes manejar el caso en que alguna de las propiedades sea undefined, si es necesario.
            console.error("tercerPaso o componentePresupuestal es undefined.");
        }
    }
    
}
