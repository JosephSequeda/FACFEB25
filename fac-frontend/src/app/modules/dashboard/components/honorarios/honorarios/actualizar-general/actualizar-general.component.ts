import { Component, Inject, OnInit } from '@angular/core';
import { MAT_DIALOG_DATA } from '@angular/material/dialog';
import { FormGroup, FormBuilder, FormControl, Validators } from '@angular/forms';
import { HonorariosService } from 'src/app/core/services/honorarios.service';
import { ActualizarHonorariosData } from '../actualizar-honorarios/actualizar-honorarios.component';
import { MatDialogRef } from '@angular/material/dialog';


@Component({
  selector: 'app-actualizar-general',
  templateUrl: './actualizar-general.component.html',
  styleUrls: ['./actualizar-general.component.scss']
})
export class ActualizarGeneralComponent implements OnInit {
  years: number[] = [];
constructor(
  @Inject(MAT_DIALOG_DATA) public data: any,
  private dialogRef: MatDialogRef<ActualizarGeneralComponent>,
  public form: FormBuilder,
  private honorariosService: HonorariosService){

}

updateHonorario!: FormGroup;
ngOnInit(): void {
  this.buildform();
  this.generateYears();
}

generateYears() {
  const currentYear = new Date().getFullYear();
  for (let i = 0; i < 3; i++) {
    this.years.push(currentYear + i);
  }
}

buildform() {
  
  this.updateHonorario = this.form.group({
    year: new FormControl('', [Validators.required]),  
    salario: new FormControl('', [Validators.required])  
  });
}


onSubmit() {

  const formValue = this.updateHonorario.value;
  let year = Number(formValue.year);
  let salario= Number(formValue.salario);


  this.actualizarHonorario(year, salario);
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
                    },
                    error: error => {
                        console.error(`Error al actualizar el honorario ${_id}:`, error);
                    }
                });
        }
    });

    this.dialogRef.close('success');

});
}


}
