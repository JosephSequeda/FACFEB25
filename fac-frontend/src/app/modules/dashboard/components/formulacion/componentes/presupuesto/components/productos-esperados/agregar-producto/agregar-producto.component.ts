import {Component, Inject, OnInit} from '@angular/core';
import {FormGroup, FormBuilder, FormControl, Validators, AbstractControl, ValidationErrors} from '@angular/forms';
import {MAT_DIALOG_DATA, MatDialogRef} from '@angular/material/dialog';

import {ProductTypeService} from 'src/app/core/services/product-type.service';
import {ProjectEntryService} from 'src/app/core/services/project-entry.service';
import {SaveStateService} from 'src/app/core/services/saveStateService/save-state.service';
import {StateInterface, SubActividad} from 'src/app/core/services/saveStateService/StateInterface';

@Component({
    selector: 'app-agregar-producto',
    templateUrl: './agregar-producto.component.html',
    styleUrls: ['../../../presupuesto.component.scss']
})
export class AgregarProductoComponent implements OnInit {
    public registroProducto!: FormGroup;
    public typeIns = [];
    public Rubros = [];    
    public state!: StateInterface;
    public subActividades: SubActividad[] = [];

    constructor(@Inject(MAT_DIALOG_DATA) public data: AgregarProductoData,
                private productTypeService: ProductTypeService,
                private projectEntryService: ProjectEntryService,
                private saveStateService: SaveStateService,
                public form: FormBuilder,
                public dialogRef: MatDialogRef<AgregarProductoComponent>) {
    }

    ngOnInit(): void {
        this.state = this.saveStateService.getState();
        this.getAll();
        this.builder();
    }

    getAll(): void {
        if (this.data && this.data.idCon) 
        {        
            this.productTypeService.getIdConv(this.data.idCon)
                .subscribe(r => {
                    this.typeIns = r;
                });
            this.projectEntryService.getIdConv(this.data.idCon)
                .subscribe(response => {
                    const selectedRubros = this.state?.tercerPaso?.componentePresupuestal?.personalCientifico;
                    const listRubros: string[] = [];
                    if (Array.isArray(selectedRubros) && selectedRubros.length > 0) {
                        selectedRubros.forEach(rubro => listRubros.push(rubro.NombreRubro));
                        this.Rubros = response.filter((rubro: { descr: string; }) => listRubros.includes(rubro.descr));
                    } else {
                        this.Rubros = [];
                    }
                });
        }
        if (this.state?.tercerPaso?.actividades) {
            this.state.tercerPaso.actividades.map(actividad => {
                if (actividad.subActividad) 
                {
                this.subActividades = [...this.subActividades, ...actividad.subActividad];
                }
            });
        } else {
            this.subActividades = [];
        }
    }

    builder(): void {
        if (!this.data.actualizar) {
            this.registroProducto = this.form.group({
                tipoProducto: new FormControl('', [Validators.required]),
                rubroRelacionado: new FormControl('', [Validators.required]),
                descripcion: new FormControl('', [Validators.required]),
                partFuerza: new FormControl('', [Validators.required]),
                partOtros: new FormControl('', [Validators.required]),
                subActividad: new FormControl('', [Validators.required]),
                
            }, { validators: this.validateSum100 });
        } else {
            this.registroProducto = this.form.group({
                tipoProducto: new FormControl(this.data.tipoProducto, [Validators.required]),
                rubroRelacionado: new FormControl(this.data.rubroSeleccionado, [Validators.required]),
                descripcion: new FormControl(this.data.descripcion, [Validators.required]),
                partFuerza: new FormControl(this.data.PartFuerza, [Validators.required]),
                partOtros: new FormControl(this.data.PartOtros, [Validators.required]),
                subActividad: new FormControl(this.data.PartOtros, [Validators.required]),
            }, { validators: this.validateSum100 });

        }
    }

    guardarProducto(): void {
        let Productos = JSON.parse(localStorage.getItem('productosEsperados')||'[]');
        if (Productos == null) {
            Productos = [];
            Productos.push(this.registroProducto.value);
        } else {
            Productos.push(this.registroProducto.value);
        }
        localStorage.setItem('productosEsperados', JSON.stringify(Productos));
        Productos = [];
        this.dialogRef.close(true);
    }

     validateSum100(control: AbstractControl): ValidationErrors | null {
        const partFuerza = control.get('partFuerza');
        const partOtros = control.get('partOtros');
        
        if (partFuerza && partOtros) {
          const sum = +partFuerza.value + +partOtros.value;
          if (sum !== 100) {
            return { sumNot100: true };  // el nombre 'sumNot100' es arbitrario, puedes poner lo que prefieras
          }
        }
        
        return null;  // no hay error
      }
      

    updateProducto(): void {
        const storagelist = JSON.parse(localStorage.getItem('productosEsperados')||'[]');

        if (this.data && this.data.descripcion && this.data.tipoProducto) {
            
            const valor = this.data.descripcion + this.data.tipoProducto;

            const filtroproductos = storagelist.filter((r: { descripcion: any; tipoProducto: any; }) => r.descripcion + r.tipoProducto !== valor);
            
            filtroproductos.push(this.registroProducto.value);
            
            localStorage.setItem('productosEsperados', JSON.stringify(filtroproductos));
            
            this.dialogRef.close(true);
        }        
    }

}

export interface AgregarProductoData {
    actualizar: boolean;
    idCon?: string;
    tipoProducto?: string;
    rubroSeleccionado?: string;
    descripcion?: string;
    PartFuerza?: number;
    PartOtros?: number;
}
