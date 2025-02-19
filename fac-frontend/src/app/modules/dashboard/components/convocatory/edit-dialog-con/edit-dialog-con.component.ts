import { Component, Inject } from '@angular/core';
import { FormBuilder, FormControl, FormGroup } from '@angular/forms';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { ConvocatoryService } from '../services/convocatory.service';
import { ConModel } from 'src/app/shared/models/convocatoria';

@Component({
  selector: 'app-edit-dialog-con',
  templateUrl: './edit-dialog-con.component.html',
  styleUrls: ['./edit-dialog-con.component.scss']
})
export class EditDialogConComponent {

  name: string;
  Descripcion: string;
  updateConv: FormGroup;
  idload:string;

  constructor(@Inject(MAT_DIALOG_DATA) 
              public data: EditarConvDialogData,
              private dialogRef: MatDialogRef<EditDialogConComponent>,
              private convocatoryService: ConvocatoryService, 
              private fb: FormBuilder,) { }

  
  ngOnInit(): void {
    this.buildForm();
    this.getAll();
  }
  
  getAll(){
    this.convocatoryService.getById(this.data.id).subscribe( r=>{
      this.Descripcion = r.Descripcion;
      this.name = r.name;
     })
  }

  private buildForm() {
    this.updateConv = this.fb.group({
      name: new FormControl(this.name),
      Descripcion: new FormControl(this.Descripcion),
    });
  }

  onSubmit() {
    const datos = this.updateConv.value;

    this.UpdateConv(datos);

    this.dialogRef.close('success');

  }

  UpdateConv(user: ConModel) {
    this.convocatoryService.update(this.data.id, user).subscribe({
      next: (result) => {
        // Actualización exitosa
        this.dialogRef.close('success');
      },
      error: (error) => {
        // Error al actualizar, puedes mostrar un mensaje o manejarlo según tus necesidades
        console.error('Error al actualizar la convocatoria:', error);
        this.dialogRef.close('error');
      }
    });
  }

}

export interface EditarConvDialogData {
  id: string;
}
