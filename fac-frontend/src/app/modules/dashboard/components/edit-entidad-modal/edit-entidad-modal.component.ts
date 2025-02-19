import { Component } from '@angular/core';
import { EntidadService } from 'src/app/core/services/entidades.service';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';


@Component({
  selector: 'app-edit-entidad-modal',
  templateUrl: './edit-entidad-modal.component.html',
  styleUrls: ['./edit-entidad-modal.component.scss']
})
export class EditEntidadModalComponent {

  public entidad;

  constructor(
    public dialogRef: MatDialogRef<EditEntidadModalComponent>,
    private entidadService: EntidadService)
  {

  }


  ngOnInit() {
    this.entidadService.getEntidad().subscribe({
      next: (res) => {
        if (res && res.entidad) {
          this.entidad = res.entidad;
          console.log('Entidad recibida del servicio:', this.entidad);
        } else {
          console.error('La respuesta no contiene la entidad esperada:', res);
        }
      },
      error: (error) => {
        console.error('Error al obtener la entidad:', error);
      }
    });
  }
  
  

  onCancel(): void {    
    this.dialogRef.close();
  }

  onSave(): void {
    this.entidadService.updateEntidad(this.entidad).subscribe({
      next: (response) => {
  
        console.log("Entidad actualizada con éxito.", response);
        this.dialogRef.close(this.entidad); // Cierras el modal y devuelves la entidad actualizada
      },
      error: (error) => {
        // Maneja cualquier error que pueda surgir durante la actualización.
        console.error("Error al actualizar la entidad.", error);
      }
    });
  }
  

}
