import { Component, OnInit } from '@angular/core';
import { HonorariosService } from 'src/app/core/services/honorarios.service';
import { FormBuilder, FormGroup } from '@angular/forms';
import { ActualizarHonorariosData } from './actualizar-honorarios/actualizar-honorarios.component';
import { MatDialog } from '@angular/material/dialog';
import { ActualizarGeneralComponent } from './actualizar-general/actualizar-general.component';
import { MensajeService } from 'src/app/core/services/mensaje.service';
import { ToastService } from 'src/app/core/services/toast.service';

@Component({
  selector: 'app-honorarios',
  templateUrl: './honorarios.component.html',
  styleUrls: ['./honorarios.component.scss']
})
export class HonorariosComponent implements OnInit {
  
  honorarios!: FormGroup;
  activate = true;
  
  constructor(private honorariosService: HonorariosService, 
    public dialog: MatDialog,private fb: FormBuilder,
    private mensajeService: MensajeService,
    private toastService: ToastService) {}

  displayedColumns: string[] = ['formacion', 'experiencia', 'tope'];

  ngOnInit(): void {
    this.getAll();
  }
  
  dataSource = [];

  
  openActualizarGeneralDialog(): void {
    const dialogRef = this.dialog.open(ActualizarGeneralComponent, {
      width: '500px',
      height: '370px',
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result === 'success') {
        this.toastService.showSuccess('Honorarios actualizados correctamente');
        this.mensajeService.showExito('Honorarios actualizados correctamente');        
        this.getAll();
      } else {
        this.toastService.showWarning('Operación Cancelada!');
        this.mensajeService.showAdvertencia('Operación Cancelada!');        
      }
    });
  }


  getAll() {
      this.honorariosService.getall().subscribe(r => {
        this.dataSource = (r as any)['honorarios'];
      })
  }

  
  actualizarHonorario(year: number, smv: number): void {
    
    const valores = {
        1  : 16.722,
        2  : 15.99,
        3  : 15.99,
        4  : 13.05,
        5  : 11.65,
        6  : 10.84,
        7  : 10.62,
        8  : 9.19,
        9  : 6.91,
        10 : 5.57,
        11 : 5.03,
        12 : 4.52,
        13 : 3.7,
        14 : 3.39,
        15 : 3.09,
        16 : 2.09,
        17 : 1.98,
        18 : 1.52,
    };


    this.honorariosService.getall().subscribe(r => {
      const honorarios: ActualizarHonorariosData[] = r['honorarios'];

      honorarios.forEach(honorario => {
          const _id = honorario._id;
          const honorarioId = honorario.honorarioId;

          if (honorarioId) {
              let slmArray: { year: number, smv: number }[] = honorario.slm || [];
                        
              const foundIndex = slmArray.findIndex(slmObj => slmObj.year === year);

              if (foundIndex !== -1) {
                  slmArray[foundIndex].smv = smv;  // Actualiza si ya existe
              } else {
                  slmArray.push({ year, smv });  // Añade si no existe
              }

              const datos = {
                  honorarioId: honorarioId,
                  topeMaximo: Math.round(smv * valores[honorarioId]),
                  slm: slmArray
              };   

              this.honorariosService.update(_id, datos)
                  .subscribe({
                      next: response => {
                          console.log(`Honorario ${honorarioId} actualizado:`, response);
                      },
                      error: error => {
                          console.error(`Error al actualizar el honorario ${_id}:`, error);
                      }
                  });
          }
      });
  });
}


  delet(id: any) {
    this.honorariosService.delete(id).subscribe(r => {
      this.getAll();
    })
  }  

}


