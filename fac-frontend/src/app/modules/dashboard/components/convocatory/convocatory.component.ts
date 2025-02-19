import {Component, OnInit} from '@angular/core';
import {ConvocatoryService} from './services/convocatory.service';
import {Router} from '@angular/router';
import { AuthService } from 'src/app/core/services/auth.service';
import {ConfirmDialogComponent, ConfirmacionDialogData} from '../partials/Dialog/confirm-dialog/confirm-dialog.component';
import {MatDialog} from '@angular/material/dialog';
import {EditDialogConComponent, EditarConvDialogData} from './edit-dialog-con/edit-dialog-con.component';
import {ConvoCreateComponent} from './convo-create/convo-create.component';
import {SucessDialogComponent, SucessDialogData} from '../partials/Dialog/sucess-dialog/sucess-dialog.component';
import { Roles } from 'src/app/core/enums/roles.enum';
import { MatTableDataSource } from '@angular/material/table';
import { MatPaginator } from '@angular/material/paginator';
import {MatSort} from '@angular/material/sort'
import { ViewChild } from '@angular/core';
import { MensajeService } from 'src/app/core/services/mensaje.service';
import { ToastService } from 'src/app/core/services/toast.service';
import { catchError } from 'rxjs/operators';


@Component({
    selector: 'app-convocatory',
    templateUrl: './convocatory.component.html',
    styleUrls: ['./convocatory.component.scss']
})
export class ConvocatoryAdminComponent implements OnInit {

    Usuario: any;
    rows = [];
    temp = [];
    role = Roles

    displayedColumns: string[] = ['nombreConvocatoria', 'descripcion', 'estado', 'acciones'];
    dataSource = new MatTableDataSource<ConvocatoriaAplanado>();
    @ViewChild(MatSort) sort!: MatSort;
    @ViewChild(MatPaginator) paginator!: MatPaginator;

    constructor(
        private convocatoryServece: ConvocatoryService,
        private router: Router,
        public authService: AuthService,
        public dialog: MatDialog,
        private mensajeService: MensajeService,
        private toastService: ToastService        
    ) {
    }

    ngOnInit(): void {

        this.authService.getUserByToken().subscribe({
            next: (response) => {
              if ('user' in response) {
                this.Usuario = response.user;
              } else {
                console.error('La propiedad "user" no existe en la respuesta:', response);
              }
            },
            error: (error) => {
              console.error('Error obteniendo el usuario:', error);
            }
          });

        this.getAll();
    }

    getAll() {
        this.convocatoryServece.getall()
        .subscribe( convocatorias => {

            if (this.Usuario.role.name !== 'Administrador') {
                convocatorias = convocatorias.slice(1);
            }


            // Aplanar los datos
            const convocatoriasAplanados: ConvocatoriaAplanado[] = convocatorias.map((convocatoria, index) => {
                return {
                    isFirst: index === 0,  // Agregar esta propiedad
                    idConvocatoria:convocatoria._id,
                    nombreConvocatoria: convocatoria.name,
                    descripcion: convocatoria.Descripcion,
                    estado: convocatoria.isActive,
                };});
      
            this.dataSource.data = convocatoriasAplanados;
            this.dataSource.sort = this.sort;
            this.dataSource.paginator = this.paginator;
          }
        );
    }

    applyFilter(event: Event) {
        const filterValue = (event.target as HTMLInputElement).value.trim().toLowerCase();
        this.dataSource.filter = filterValue;
      }    

    public goToProject() {
        this.router.navigate(['project']);
    }

    update(id, status, name) {
        let encabezado;
        let descripcion;
        let state;
      
        if (status) {
          encabezado = `Desactivar Convenio`;
          descripcion = `¿Se encuentra seguro de que quiere Desactivar la convenio "${name}"?`;
          state = false;
        } else {
          encabezado = `Activar Convenio`;
          descripcion = `¿Se encuentra seguro de que quiere Activar la convenio "${name}"?`;
          state = true;
        }
      
        const datos: ConfirmacionDialogData = {
          icono: 'info',
          severidad: 'dialog-info',
          encabezado: encabezado,
          descripcion: descripcion
        };
      
        const dialogRef = this.dialog.open(ConfirmDialogComponent, {
          ariaLabel: `${encabezado} ${name}`,
          role: 'alertdialog',
          autoFocus: false,
          data: datos
        });
      
        dialogRef.afterClosed().subscribe(result => {
          if (result == "true") {
            try {
              this.convocatoryServece.activeOrDeactivateUser(id, state);
              this.getAll();
                    
              this.mensajeService.showExito(`El proceso para ${encabezado} ${name} se ha completado Satisfactoriamente`);
              this.toastService.showSuccess(`El proceso para ${encabezado} ${name} se ha completado Satisfactoriamente`);

            } catch (error) {
              // Manejar el error si es necesario
            }
          } else {
            this.getAll();
          }
        });
        this.getAll();
      }
      

    deleteConvocatoria(id, name) {
        let datos: ConfirmacionDialogData = {
          icono: 'info',
          severidad: 'dialog-info',
          encabezado: 'Eliminar Convenio',
          descripcion: `¿Se encuentra seguro de que quiere eliminar la ${name}?`
        };
      
        const dialogRef = this.dialog.open(ConfirmDialogComponent, {
          ariaLabel: `Confirmar eliminación`,
          role: 'alertdialog',
          autoFocus: false,
          data: datos
        });
      
        dialogRef.afterClosed().subscribe(result => {
          if (result == "true") {
            this.convocatoryServece.delete(id)
            .pipe(
                catchError(error => {
                this.mensajeService.showExito('❌ Error al eliminar la convocatoria. 😔');
                this.toastService.showSuccess('❌ Error al eliminar la convocatoria. 😔');
                throw error;
                })
            )
            .subscribe(result => {
                this.getAll();
                this.mensajeService.showExito('🗑️ Convocatoria eliminada exitosamente. 🎉');
                this.toastService.showSuccess('🗑️ Convocatoria eliminada exitosamente. 🎉');
            });
          }
        });
      }    

    editar(id) {
        let datos: EditarConvDialogData = {
            id: id
        }
        const dialogRef = this.dialog.open(EditDialogConComponent, {            
            role: 'alertdialog',
            autoFocus: false,
            data: datos
        });
        
        dialogRef.afterClosed().subscribe(result => {
            if (result === 'success') {                
                this.toastService.showSuccess(`El Proceso para editar el Convenio se ha completado Satisfactoriamente`);
                this.mensajeService.showExito(`El Proceso para editar el Convenio se ha completado Satisfactoriamente`);
                this.getAll();
            }
            else
            {
                this.toastService.showError(`El Proceso para editar el Convenio no se pudo completar!`);
                this.mensajeService.showError(`El Proceso para editar el Convenio no se pudo completar!`);
                this.getAll();
            }
        });
    }

    openDigCreate() {
        const dialogRef = this.dialog.open(ConvoCreateComponent, {            
            role: 'alertdialog',
            autoFocus: false
        });
        dialogRef.afterClosed().subscribe(result => {
            this.getAll();
        });
    }

}
interface ConvocatoriaAplanado {
    isFirst:boolean;
    idConvocatoria:string;
    nombreConvocatoria: string;
    descripcion: string;
    estado: boolean;
  }