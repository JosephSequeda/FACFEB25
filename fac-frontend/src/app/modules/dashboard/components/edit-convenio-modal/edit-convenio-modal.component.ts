import { Component, Inject } from '@angular/core';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { ConvocatoryService } from 'src/app/core/services/convocatory.service';
import { ProjectService } from 'src/app/core/services/project.service';
import { MensajeService } from 'src/app/core/services/mensaje.service';

@Component({
  selector: 'app-edit-convenio-modal',
  templateUrl: './edit-convenio-modal.component.html',
  styleUrls: ['./edit-convenio-modal.component.scss']
})
export class EditConvenioModalComponent {
  conveniosActivos: Convocatoria[] = [];
  proyecto : any;

  constructor(
    public dialogRef: MatDialogRef<EditConvenioModalComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,
    private convenioService: ConvocatoryService,
    private projectService : ProjectService,
    private mensajeService: MensajeService,
  ) { }

  ngOnInit() {
    this.convenioService.getConveniosActivos().subscribe(convocatorias => {
        const activos = convocatorias.filter(convocatoria => convocatoria.isActive);
        this.conveniosActivos = [...this.conveniosActivos, ...activos];
    });
    
}

  onCancel(): void {    
    this.dialogRef.close();
  }

  onSave(): void {
    if (!this.data.Convocatoria._id) {
      // Mostrar un mensaje de error y evitar la actualización
      this.mensajeService.showError('Por favor, seleccione una convocatoria antes de actualizar el proyecto.');
      return;
    }
  
    this.projectService.update(this.data._id, this.data).subscribe({
      next: (response) => {
        console.log("Proyecto actualizado exitosamente.");
        this.dialogRef.close(this.data);
      },
      error: (error) => {
        console.error("Error al actualizar el proyecto:", error);
      }
    });
  }
  



  

}
interface Convocatoria{
  _id:string,
  name: string;
  Descripcion:string;
  isActive: boolean;  
}