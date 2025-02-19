import { Component, Inject, OnInit } from '@angular/core';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { FormGroup, FormBuilder, FormControl, Validators } from '@angular/forms';

import { GroupCategoryService } from 'src/app/core/services/group-category.service'
import { CommonSimpleModel } from 'src/app/shared/models/common-simple.model';
import {SaveStateService} from 'src/app/core/services/saveStateService/save-state.service';
import {Grupo, StateInterface} from 'src/app/core/services/saveStateService/StateInterface';

@Component({
  selector: 'app-registrar-grupo',
  templateUrl: './registrar-grupo.component.html',
  styleUrls: ['../../../cientifico-tecnologico.component.scss']
})
export class RegistrarGrupoComponent implements OnInit {

  groupCats: CommonSimpleModel[] = [];
  Convocatoria!: string;
  registroGrupo!: FormGroup;
  private state!: StateInterface;
  public showErrorGroupCode = false;
  public errorMessageGroupCode = 'Ya existe un grupo con el código ingresado por favor cambielo';

  constructor(
      @Inject(MAT_DIALOG_DATA) public data: RegistrarGrupoData,
      private groupCategoryService: GroupCategoryService,
      public form: FormBuilder,
      public dialogRef: MatDialogRef<RegistrarGrupoComponent>,
      private saveStateService: SaveStateService
  ) { }

  ngOnInit(): void {
    this.builder();
    this.getAll();
    this.state = this.saveStateService.getState();
    const listaDeGrupos = this.state?.segundoPaso?.listaDeGrupos ? this.state.segundoPaso.listaDeGrupos : [];
    const equipoDeInvestigacion = this.state?.segundoPaso?.equipoDeInvestigacion ? this.state.segundoPaso.equipoDeInvestigacion : [];
    this.state = {
      ...this.saveStateService.getState(),
      segundoPaso: {
        listaDeGrupos,
        equipoDeInvestigacion
      }
    };
    //this.Convocatoria = this.data.idCon;
    this.Convocatoria = this.data.idCon as string;
  }

  builder() {
    if (this.data.actualizar) {
      this.registroGrupo = this.form.group({
        nombreGrupo: new FormControl(this.data.nombreGrupo, [Validators.required]),
        codigo: new FormControl(this.data.codigoGrupo, [Validators.required]),
        categoria: new FormControl(this.data.categoria, [Validators.required]),
        lider: new FormControl(this.data.categoria, [Validators.required]),
        antiguedad: new FormControl(this.data.antiguedad, [Validators.required, Validators.min(0)]),
        entidad: new FormControl(this.data.entidad, [Validators.required])
      });
    } else {
      this.registroGrupo = this.form.group({
        nombreGrupo: new FormControl('', [Validators.required]),
        codigo: new FormControl('', [Validators.required]),
        categoria: new FormControl('', [Validators.required]),
        lider: new FormControl('', [Validators.required]),
        antiguedad: new FormControl('', [Validators.required, Validators.min(0)]),
        entidad: new FormControl('', [Validators.required])
      });
    }
  }

  updateGrupo() {
    let listaDeGrupos = [];
    const storagelist = JSON.parse(localStorage.getItem('grupos') || '[]');
    const filtrogrupo = storagelist.filter((r: Grupo) => r.nombreGrupo != this.data.nombreGrupo);
    filtrogrupo.push(this.registroGrupo.value);
    if (this.state.segundoPaso && this.state.segundoPaso.listaDeGrupos) {
      listaDeGrupos = this.state.segundoPaso.listaDeGrupos.map(grupo => {         
      });
  }    
    this.updateState();
    localStorage.setItem('grupos', JSON.stringify(filtrogrupo));
    this.dialogRef.close(this.state);
}


  getAll() {
    if (this.data.idCon) {
        this.groupCategoryService.getIdConv(this.data.idCon).subscribe(r => {
            this.groupCats = r;
        });
    } else {
        console.log('this.data.idCon es undefined');
    }
  }


  guardarGrupo() {                      
    let listGroup = JSON.parse(localStorage.getItem('grupos') || '[]');
    if (listGroup == null) { listGroup = []; }
    listGroup.push(this.registroGrupo.value);
    localStorage.setItem('grupos', JSON.stringify(listGroup));

    const {antiguedad, categoria, codigo, entidad, nombreGrupo, lider} = this.registroGrupo.value;

    // Asegurarse de que 'segundoPaso' está definido
    if (!this.state.segundoPaso) {
        this.state.segundoPaso = {
            listaDeGrupos: []
            // Aquí puedes inicializar otros campos de 'segundoPaso' si es necesario
        };
    } else if (!this.state.segundoPaso.listaDeGrupos) {
        // Si 'segundoPaso' está definido pero 'listaDeGrupos' no lo está
        this.state.segundoPaso.listaDeGrupos = [];
    }

    const numero = (this.state.segundoPaso?.listaDeGrupos?.length || 0) + 1;

    const nuevoGrupo: Grupo = {
      numero,
      nombreGrupo,
      lider,
      codigo,
      categoria,
      antiguedad,
      entidad
    };

    // Aquí se usa el operador '!' para asegurar al compilador que listaDeGrupos no es undefined
    this.state.segundoPaso.listaDeGrupos!.push(nuevoGrupo);

    this.updateState();
    this.dialogRef.close(this.state);
}



public validateGroupCode(code: string): void {
  this.showErrorGroupCode = Boolean(this.state.segundoPaso?.listaDeGrupos?.find(group => group.codigo?.toString() === code));
}

  private updateState(): void {
    this.state = {
      ...this.saveStateService.getState(),
      segundoPaso: this.state.segundoPaso
    };
    this.saveStateService.setState(this.state);
  }
}
export interface RegistrarGrupoData {
  actualizar: boolean;
  idCon?: string;
  nombreGrupo?: string;
  codigoGrupo?: number;
  categoria?: string;
  antiguedad?: number;
  entidad?: string;
}
