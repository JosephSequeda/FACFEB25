import {Component, OnInit} from '@angular/core';
import {ActivatedRoute} from '@angular/router';
import {AgregarDetallesRubros} from 'src/app/shared/models/project.model';
import { ProjectService } from 'src/app/core/services/project.service';
import {MatDialog} from '@angular/material/dialog';
import {AgregarPresupuestoComponent} from '../agregar-presupuesto/agregar-presupuesto.component';
import {SucessDialogComponent} from '../../../partials/Dialog/sucess-dialog/sucess-dialog.component';
import {ModalViewDocumentsRubroComponent} from '../modal-view-documents-rubro/modal-view-documents-rubro.component';

import { MensajeService } from 'src/app/core/services/mensaje.service';
import { ToastService } from 'src/app/core/services/toast.service';

@Component({
    selector: 'app-seguimiento-rubro',
    templateUrl: './seguimiento-rubro.component.html',
    styleUrls: ['./seguimiento-rubro.component.scss']
})
export class SeguimientoRubroComponent implements OnInit {
    public listaDeRubros: AgregarDetallesRubros[];
    public displayedColumns: string[] = ['Rubros', 'PresupuestoAsignado', 'PresupuestoEjecutado', 'Cumplimiento'];
    public ACTIONS = 'Acciones';
    public RUBRO = 'Rubro';
    public PRESUPUESTO_ASIGNADO = 'Presupuesto asignado';
    public PRESUPUESTO_EJECUTADO = 'Presupuesto Comprometido';
    public CUMPLIMIENTO = 'Cumplimiento';
    public TIPO_DE_RUBRO = 'Tipo de rubro';
    public ADD_PRESUPUESTO = 'Agregar presupuesto ejecutado';
    public project;
    public editarRubroCostoMax = 0;

    constructor(
        private rutaActiva: ActivatedRoute,
        private projectService: ProjectService,
        public dialog: MatDialog,
        private mensajeService: MensajeService,
        private toastService: ToastService) {
    }

    ngOnInit(): void {
        this.getAllRubros();
    }

    private getAllRubros(): void {
        const projectId = this.rutaActiva.snapshot.params['id'];
        this.projectService.getById(projectId)
            .subscribe(response => {
                this.project = response;
                this.listaDeRubros = response.Proyecto.AgregarDetallesRubros;
            });
    }

    private updateRubro(presupuestoObject): void {
        const { id, presupuesto, factura } = presupuestoObject;
        const projectId = this.rutaActiva.snapshot.params['id'];
      
        this.projectService.updateRubro(projectId, id, Number(presupuesto), factura)
          .subscribe(r => {
            // Utilizar el servicio de mensajes
            this.mensajeService.showExito('Seguimiento de rubros guardado satisfactoriamente');
      
            // Utilizar el servicio de notificación (toast)
            this.toastService.showSuccess('Seguimiento de rubros guardado satisfactoriamente');
      
            this.ngOnInit(); // Puedes mover esto fuera del bloque subscribe si no depende directamente del resultado de la actualización.
          });
      }
      

    public calculateCumplimiento(assigned: number, rubro): string {
        const executed = this.getPresupuestoEjecutado(rubro);
        const total = executed * 100 / assigned;
        return `${total.toFixed(2)} %`;
    }

    public setPresupuesto(name: string, id: string, costoTotal: number, rubro): void {
        const maxLimit = costoTotal - this.getPresupuestoEjecutado(rubro);

        this.dialog.open(AgregarPresupuestoComponent, {data: {name, id, maxLimit}}) //maxlimit es el monto maximo que puede gastar
            .afterClosed()
            .subscribe(presupuestoResponse => {
                if (presupuestoResponse.presupuesto && presupuestoResponse.factura) {
                    this.updateRubro(presupuestoResponse);
                }
            });
    }

    public viewDocuments(rubroId: string, name: string, costoTotal: number, rubro): void {
        const maxLimit = costoTotal - this.getPresupuestoEjecutado(rubro);
        this.editarRubroCostoMax = maxLimit;
        const selectedRubro = this.listaDeRubros.find(rubro => rubro._id === rubroId);
        if (!selectedRubro) {
            return;
        }
//Le envía al modal de ver gastos los siguientes datos empaquetados en {data}
        this.dialog.open(ModalViewDocumentsRubroComponent, {data:
            {
                rubros: selectedRubro.listaRubros,
                name: selectedRubro.NombreRubro,
                projectId: this.rutaActiva.snapshot.params['id'],
                rubroDetalleId: rubroId,
                maxmonto: this.editarRubroCostoMax //Enviamos maxmonto para poder usarlo en el modal de editar
            }})
            .afterClosed()
            .subscribe(() => {
                this.ngOnInit();
            });
    }

    public getPresupuestoEjecutado(rubro): number {
        return rubro.reduce((acc, actual) => {
            return acc + actual.rubro;
        }, 0);
    }
}
