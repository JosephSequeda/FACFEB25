import {Component, OnInit, ViewEncapsulation,Renderer2} from '@angular/core';
import {UsersService} from './services/users.service';
import {MatDialog} from '@angular/material/dialog';
import {ConfirmDialogComponent} from '../partials/Dialog/confirm-dialog/confirm-dialog.component';
import {EditDialogComponent} from './edit-dialog/edit-dialog.component';
import {SucessDialogComponent} from '../partials/Dialog/sucess-dialog/sucess-dialog.component';
import {finalize} from 'rxjs/operators';
import { MatTableDataSource } from '@angular/material/table';
import { MatPaginator } from '@angular/material/paginator';
import {MatSort} from '@angular/material/sort'
import { ViewChild } from '@angular/core';
import { MensajeService } from 'src/app/core/services/mensaje.service';
import { ToastService } from 'src/app/core/services/toast.service';


export class Usuarios {
    name: string;
    position: number;
    weight: number;
    symbol: string;
}

@Component({
    selector: 'app-users',
    templateUrl: './users.component.html',
    styleUrls: ['./users.component.scss'],
    encapsulation: ViewEncapsulation.None,
})
export class UsersComponent implements OnInit {
    //public usuarios: Usuarios[] = [];
    public rows = [];
    displayedColumns: string[] = ['nombreUsuario', 'email', 'identificacion', 'rol', 'estado', 'acciones'];
    dataSource = new MatTableDataSource<UsuarioAplanado>();
    @ViewChild(MatSort) sort!: MatSort;
    @ViewChild(MatPaginator) paginator!: MatPaginator;




    constructor(private usersService: UsersService, 
                public dialog: MatDialog,
                private mensajeService: MensajeService,
                private toastService: ToastService) {
    }

    ngOnInit(): void {
        this.getAllUsers();
    }


  



    private getAllUsers(): void {
        this.usersService.getAll()
            .subscribe( usuarios => {
                // Aplanar los datos
                const usuariosAplanados: UsuarioAplanado[] = usuarios.map(usuario => {
                  return {
                    idUsuario:usuario._id,
                    nombreUsuario: usuario.profile.names+' '+usuario.profile.surname,
                    email: usuario.email,
                    identificacion: usuario.identification,
                    rol: usuario.role.name,
                    estado: usuario.isActive,
                  };
                });
          
                this.dataSource.data = usuariosAplanados;
                this.dataSource.sort = this.sort;
                this.dataSource.paginator = this.paginator;
              }
            );
    }

    applyFilter(event: Event) {
        const filterValue = (event.target as HTMLInputElement).value.trim().toLowerCase();
        this.dataSource.filter = filterValue;
      }    

    public deleteUser(id, name): void {
        this.dialog.open(ConfirmDialogComponent, {
            ariaLabel: `Confirmar eliminación el usuario `,
            role: 'alertdialog',
            autoFocus: false,
            data: {
                icono: 'info',
                severidad: 'dialog-info',
                encabezado: 'Eliminar Usuario',
                descripcion: `¿Se encuentra seguro de eliminar el Usuario ${name}?`
            }
        }).afterClosed().subscribe(result => {
            if (result === 'true') {
                this.usersService.delete(id)
                .pipe(finalize(() => {
                    // Muestra un mensaje de éxito con el servicio ToastService

                    this.toastService.showSuccess('Usuario eliminado correctamente');
                    this.mensajeService.showExito('Usuario eliminado correctamente');
                    this.getAllUsers();
                }))
                    .subscribe(() => {});
            }
        });
    }



    public update(id, status, name): void {
        const encabezado = status ? 'Desactivar usuario' : 'Activar usuario';
        const descripcion = status ? `¿Se encuentra seguro de Desactivar el Usuario ${name}?` : `¿Se encuentra seguro de Activar el Usuario ${name}?`;
        const state = !status;

        this.dialog.open(ConfirmDialogComponent, {
            ariaLabel: `${encabezado} ${name} `,
            role: 'alertdialog',
            autoFocus: false,
            data: {icono: 'info', severidad: 'dialog-info', encabezado, descripcion}
        }).afterClosed().subscribe(result => {
            if (result === 'true') {
                try {
                    this.usersService.activeOrDeactivateUser(id, state)
                        .pipe(finalize(() => {
                           
                        this.mensajeService.showExito(`El Proceso para ${encabezado} ${name} se ha completado Satisfactoriamente`);
                        this.toastService.showSuccess(`El Proceso para ${encabezado} ${name} se ha completado Satisfactoriamente`);
                            
                        this.getAllUsers();
                        }))
                         .subscribe();
                } catch (error) {
                }
            } else {
                this.getAllUsers();
            }
        });
    }

    public editar(id): void {
        this.dialog.open(EditDialogComponent, {
            ariaLabel: `Editar`,
            role: 'alertdialog',
            autoFocus: false,
            data: { id }
        }).afterClosed().subscribe(result => {
            if (result === 'success') {
                // this.mostrarMensajeExito();
                this.toastService.showSuccess(`El Proceso para editar el usuario se ha completado Satisfactoriamente`);
                this.mensajeService.showExito(`El Proceso para editar el usuario se ha completado Satisfactoriamente`);
                this.getAllUsers();
            }
        });
    }
 
}

interface UsuarioAplanado {
    idUsuario:string;
    nombreUsuario: string;
    email: string;
    identificacion: string;
    rol: string;
    estado: boolean;
  }