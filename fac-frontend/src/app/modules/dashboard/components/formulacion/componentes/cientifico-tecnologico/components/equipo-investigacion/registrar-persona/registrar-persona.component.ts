import {Component, Inject, OnInit} from '@angular/core';
import {MatDialogRef, MAT_DIALOG_DATA, MatDialog} from '@angular/material/dialog';
import {FormGroup, FormBuilder, FormControl, Validators} from '@angular/forms';


import {InvTeamPersonPositionService} from 'src/app/core/services/inv-team-person-position.service';
import {CommonSimpleModel} from 'src/app/shared/models/common-simple.model';
import {UsersService} from 'src/app/core/services//users.service';
import {SaveStateService} from 'src/app/core/services/saveStateService/save-state.service';
import {Grupo, StateInterface} from 'src/app/core/services/saveStateService/StateInterface';
import {AgregarInvestigadorComponent} from '../agregar-investigador/agregar-investigador.component';
import {Observable} from "rxjs";
import {finalize, map, startWith} from "rxjs/operators";

const ELEMENT_DATA = {
    nombreGrupo: 'Sin Grupo'
};

@Component({
    selector: 'app-registrar-persona',
    templateUrl: './registrar-persona.component.html',
    styleUrls: ['../../../cientifico-tecnologico.component.scss']
})
export class RegistrarPersonaComponent implements OnInit {

    public RolFuncion: CommonSimpleModel[] = [];
    public Grupos: { nombreGrupo: string }[] = [];
    public registroPersona!: FormGroup;
    public cargo: any[] = [];
    public dedicacion!: string;
    public vlrgrupo!: string;
    public investigators: any[] = [];

    public investigatorsNames: string[] = [];
    public grupos!: Grupo[];
    public myControl = new FormControl();
    filteredOptions!: Observable<string[]>;


    private state!: StateInterface;
    selectedInvestigator: any;

    constructor(
        @Inject(MAT_DIALOG_DATA) public data: EquipoInvestigacion,
        private invTeamPersonPositionService: InvTeamPersonPositionService,
        public form: FormBuilder,
        private usersService: UsersService,
        private saveStateService: SaveStateService,
        public dialog: MatDialog,
        public dialogRef: MatDialogRef<RegistrarPersonaComponent>) {
    }

    ngOnInit(): void {
        this.state = this.saveStateService.getState();
        this.builder();
        this.getAll();
        this.getAllInvestigators();
        this.getGroups();
    }

    private initAutoComplete(): void {
        this.filteredOptions = this.myControl.valueChanges.pipe(
            startWith(''),
            map(value => this._filter(value)),
        );
    }

    private _filter(name: string): string[] {
        const filterValue = name.toLowerCase();

        return this.investigatorsNames.filter(option => option.toLowerCase().includes(filterValue));
    }

    private builder(): void {
        if (!this.data.actualizar) {
            this.registroPersona = this.form.group({
                nombres: new FormControl('', [Validators.required]),
                apellido: new FormControl('', [Validators.required]),
                identificacion: new FormControl('', [Validators.required]),
                grado: new FormControl('', [Validators.required]),
                cargo: new FormControl('', [Validators.required]),
                dedicacion: new FormControl('', [Validators.required,Validators.min(1)]),
                grupos: new FormControl('', [Validators.required]),
            });
        } else {
            this.registroPersona = this.form.group({
                nombres: new FormControl(this.data.nombres, [Validators.required]),
                apellido: new FormControl(this.data.apellidos, [Validators.required]),
                identificacion: new FormControl(this.data.identificacion, [Validators.required]),
                grado: new FormControl(this.data.grado, [Validators.required]),
                cargo: new FormControl('', [Validators.required]),
                dedicacion: new FormControl(this.data.dedicacion, [Validators.required,Validators.min(1)]),
                grupos: new FormControl('', [Validators.required]),
            });
            this.cargo = Array.isArray(this.data.cargo) ? this.data.cargo : [];
        }
    }

    private getAll(): void {
        let val = false;
        let showPrincipal = true;
        if (this.state?.segundoPaso?.equipoDeInvestigacion) {
            const hasPrincipal = this.state.segundoPaso.equipoDeInvestigacion
                .filter(investigador => investigador.cargo === 'Investigador principal');
            showPrincipal = hasPrincipal.length === 0;
        }
        this.invTeamPersonPositionService.getIdConv(this.data.idCon)
            .subscribe(response => {
                this.RolFuncion = showPrincipal ? response : response.filter((role: any) => role.descr !== 'Investigador principal');
            });
        let auto = JSON.parse(localStorage.getItem('grupos') || '[]');
        if (auto == null) {
            this.Grupos.push(ELEMENT_DATA);
        } else {
            auto.forEach((element: { nombreGrupo: string; }) => {
                if (element.nombreGrupo === 'Sin Grupo') {
                    val = true;
                }
                this.Grupos.push(element);
            });
            if (!val) {
                this.Grupos.push(ELEMENT_DATA);
            }
        }
    }

    public agregarInvestigador(): void {
        this.dialog.open(AgregarInvestigadorComponent, {})
            .afterClosed().subscribe(result => {
                this.dialogRef.close();
            });
    }

    public guardarPersona(): void {
        const {apellido, cargo, dedicacion, grado, grupos, identificacion, nombres} = this.registroPersona.value;
        const investigadorId = this.getInvestigatorId(`${nombres} ${apellido}`);
    
        // Verifica si segundoPaso y equipoDeInvestigacion existen, y si no, inicialízalos.
        if (!this.state.segundoPaso) {
            this.state.segundoPaso = {};
        }
        if (!this.state.segundoPaso.equipoDeInvestigacion) {
            this.state.segundoPaso.equipoDeInvestigacion = [];
        }
    
        this.state.segundoPaso.equipoDeInvestigacion.push({
            investigador: '',
            nombres,
            apellido,
            identificacion,
            grado,
            cargo,
            dedicacion,
            grupos,
            investigadorId
        });
    
        this.updateState();
    
        let equipoInvestigacion = JSON.parse(localStorage.getItem('equipoInvestigacion') || '[]');
        if (equipoInvestigacion == null) {
            equipoInvestigacion = [];
            equipoInvestigacion.push(this.registroPersona.value);
        } else {
            equipoInvestigacion.push(this.registroPersona.value);
        }
    
        localStorage.setItem('equipoInvestigacion', JSON.stringify(equipoInvestigacion));
        equipoInvestigacion = [];
        this.dialogRef.close(true);
    }
    

   // private getInvestigatorId(name: string): string {
     //   return this.investigators.find(investigador => `${investigador.profile.names} ${investigador.profile.surname}` === name)._id;
    //}

    private getInvestigatorId(name: string): string {
        const investigator = this.investigators.find(
            investigador => `${investigador.profile?.names} ${investigador.profile?.surname}` === name
        );
        return investigator?._id || '';
    }
    

    updatePersona(): void {
        const storagelist = JSON.parse(localStorage.getItem('equipoInvestigacion')||'[]');
        const filtroEquipo = storagelist.filter((r: { identificacion: number | undefined; }) => r.identificacion !== this.data.identificacion);
        filtroEquipo.push(this.registroPersona.value);
        localStorage.setItem('equipoInvestigacion', JSON.stringify(filtroEquipo));
        this.dialogRef.close(true);
    }

    getAllInvestigators(): void {
        
        const selectedInvestigadores = this.state?.segundoPaso?.equipoDeInvestigacion || [];
        const idInvestigadores: (string | undefined)[] = [];
        if (selectedInvestigadores.length > 0) {
            selectedInvestigadores.map((inv:any) => idInvestigadores.push(inv.identificacion));
        }
        this.usersService.getAllInvestigators()
            .pipe(finalize(() => this.initAutoComplete()))
            .subscribe((response: any[]) => {
                this.investigators = response;
                const investigadores: string[] = [];
                response.forEach(investigator => {
                    if (!idInvestigadores.includes(investigator.identification)) {
                        investigadores.push(`${investigator.profile.names} ${investigator.profile.surname}`);
                    }
                });
                this.investigatorsNames = investigadores.sort();
            });
    }

    private getGroups(): void {
        if (this.state.segundoPaso && this.state.segundoPaso.listaDeGrupos) {
            this.grupos = this.state.segundoPaso.listaDeGrupos;
        } else {
            this.grupos = []; // O cualquier valor por defecto que quieras usar en caso de que no estén definidos
        }
    }
    

    private updateState(): void {
        this.state = {
            ...this.saveStateService.getState(),
            segundoPaso: this.state.segundoPaso
        };
        this.saveStateService.setState(this.state);
    }

    public seleccionarInvestigador(event: string): void {
        const selectedInvestigator = this.investigators
            .find(investigator => `${investigator.profile.names} ${investigator.profile.surname}` === event);
        this.selectedInvestigator = selectedInvestigator;
        this.registroPersona.controls['nombres'].setValue(selectedInvestigator.profile.names);
        this.registroPersona.controls['apellido'].setValue(selectedInvestigator.profile.surname);
        this.registroPersona.controls['identificacion'].setValue(selectedInvestigator.identification);
    }
}

export interface EquipoInvestigacion {
    actualizar?: boolean;
    idCon: string;
    nombres?: string;
    apellidos?: string;
    identificacion?: number;
    grado?: [];
    cargo?: [];
    dedicacion?: number;
    grupos?: string;
}