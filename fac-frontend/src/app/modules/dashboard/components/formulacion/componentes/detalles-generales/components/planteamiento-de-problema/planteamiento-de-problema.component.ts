import { Component, OnInit } from '@angular/core';
import {FormBuilder, FormControl, FormGroup, Validators} from '@angular/forms';

import {SaveStateService} from 'src/app/core/services/saveStateService/save-state.service';
import {Planteamiento, StateInterface} from 'src/app/core/services/saveStateService/StateInterface';
import { MensajeService } from 'src/app/core/services/mensaje.service';
import { ToastService } from 'src/app/core/services/toast.service';

@Component({
  selector: 'app-planteamiento-de-problema',
  templateUrl: './planteamiento-de-problema.component.html',
  styleUrls: ['./planteamiento-de-problema.component.scss']
})
export class PlanteamientoDeProblemaComponent implements OnInit {

  public planteamientoForm!: FormGroup;
  private state!: StateInterface;

  constructor(public form: FormBuilder, private saveStateService: SaveStateService,
    private mensajeService: MensajeService,
    private toastService: ToastService) { }

  ngOnInit(): void {
    this.buildForm();
  }

  public agregarPlanteamiento(): void {    
    this.state = this.saveStateService.getState();
    const planteamiento: Planteamiento = this.planteamientoForm.value;
    this.state = {
      ...this.state,
      cuartoPaso: {
        ...this.state.cuartoPaso,
        planteamiento
      }
    };
    this.saveStateService.setState(this.state);
    this.toastService.showInfo(` Se a guardado correcatamente el planteamiento del problema`);
    this.mensajeService.showInformacion(` Se a guardado correcatamente el planteamiento del problema`);

  }

  private buildForm(): void {
    this.planteamientoForm = this.form.group({
      planteamiento: new FormControl('', [Validators.required]),
      enQueConsiste: new FormControl('', [Validators.required]),
      porQueSeRequiere: new FormControl('', [Validators.required]),
      paraQueDesarrollarlo: new FormControl('', [Validators.required]),
      beneficiosFAC: new FormControl('', [Validators.required]),
      utilidad: new FormControl(0,[Validators.min(1)]),
      inversion: new FormControl(0,[Validators.min(0)]),      
    });
  }


}