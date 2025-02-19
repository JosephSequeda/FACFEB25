import {Component, ViewChild, ElementRef} from '@angular/core';
import {SafeResourceUrl} from '@angular/platform-browser';
import {MatDialog} from '@angular/material/dialog';
import {FormGroup, FormControl} from '@angular/forms';



import {AuthStorageService} from 'src/app/core/services/storage/auth-storage/auth-storage.service';
import {InstructivosService} from 'src/app/core/services/FormIns.service';
import {SucessDialogComponent, SucessDialogData} from 'src/app/modules/dashboard/components/partials/Dialog/sucess-dialog/sucess-dialog.component';
import {VerIntructiveComponent, VerIntructiveData} from 'src/app/modules/dashboard/components/instructional/ver-intructive/ver-intructive.component';
import {CreateComplementsData, AddComplementsComponent} from './add-complements/add-complements.component';


@Component({
    selector: 'app-complementos',
    templateUrl: './complementos.component.html',
    styleUrls: ['./complementos.component.scss']
})
export class ComplementosComponent {

    @ViewChild('fileInput') fileInput!: ElementRef;
    fileAttr = 'Buscar Archivo';
    complementos = ['Estado del Arte', 'Resultados Previos', 'Resultados Esperados', 'Metodologia',
        'Marco Conceptual', 'Resumen'];

    constructor(private authStorageService: AuthStorageService,
                private InstructivosService: InstructivosService,
                public dialog: MatDialog,) {
    }

    complemento!: FormGroup;
    IdProyec: string | null | undefined;
    url!: SafeResourceUrl;
    Val = false;
    dataSource: any[] = [];
    acti = false;

    displayedColumns: string[] = ['Institucion', 'Persona'];

    ngOnInit(): void {
        this.IdProyec = localStorage.getItem('IdProyec');
        this.buildForm();
        this.getAll();
    }

    buildForm() {
        this.complemento = new FormGroup({
            Complements: new FormControl(''),
        });
    }

    getAll() {
        if (this.IdProyec != undefined) {
            this.Val = true;
            this.InstructivosService.getIdProyect(this.IdProyec).subscribe(r => {
                this.dataSource = r;
                if (this.dataSource.length === 0) {
                    this.Val = false;
                }                
            });
        } else {
            this.Val = false;
        }
    }

    ver(url: any, Nombre: any) {
        let datos: VerIntructiveData = {
            url: url,
            Nombre: Nombre
        };
        const dialogRef = this.dialog.open(VerIntructiveComponent, {
            ariaLabel: `Editar`,
            role: 'alertdialog',
            autoFocus: false,
            data: datos
        });
    }

    uploadFileEvt(imgFile: File, name: String) {
        if (name && imgFile) {
            let tamañoMaximo = 30000000;
            if (imgFile.size < tamañoMaximo) {
                if (imgFile.type.includes('pdf')) {
                    this.authStorageService.setFile(name, imgFile);
                } else {
                    alert('No es un PDF');
                }
            } else {
                alert('El PDF supera el tamaño');
            }
        }
    }
    

    openDialog() {
        let dato = this.complemento.value;

        let datos: CreateComplementsData = {
            Objet: dato.Complements
        };
        const dialogRef = this.dialog.open(AddComplementsComponent, {
            ariaLabel: `Editar`,
            role: 'alertdialog',
            autoFocus: false,
            data: datos
        });
        dialogRef.afterClosed().subscribe(r => {
            if (r != 'true') {
            } else {
                let datossucess: SucessDialogData = {
                    icono: 'done',
                    severidad: 'dialog-sucess',
                    encabezado: `Agregacion de Complemento`,
                    descripcion: `La creacion del compelemnto se ha completado Satisfactoriamente`
                };
                const dialogRef = this.dialog.open(SucessDialogComponent, {
                    ariaLabel: `La agregacion fue Satisfactoria`,
                    role: 'alertdialog',
                    autoFocus: false,
                    data: datossucess
                });
                dialogRef.afterClosed().subscribe(result => {
                    if (result == 'true') {
                        this.dataSource = [];
                        this.complementos = ['Estado del Arte', 'Resultados Previos', 'Resultados Esperados', 'Metodologia', 'Marco Conceptual', 'Resumen'];
                        var aux = this.authStorageService.getFile();
                        aux.forEach((element :any)  => {
                            this.Val = true;
                            this.dataSource.push(element);
                            var val = this.complementos.indexOf(element.name);
                            this.complementos.splice(val, 1);
                        });
                        this.acti = false;
                    }
                });
            }
        });
    }

    Activar() {
        this.acti = true;
    }

    deleteFile(dato:any) {
        const index = this.dataSource.indexOf(dato);
        if (index > -1) {
            this.dataSource.splice(index, 1);
            this.authStorageService.deleteFile(dato);
        }
    
        if (this.IdProyec != null) {
            this.InstructivosService.getIdProyect(this.IdProyec).subscribe(res => {
                res.forEach((element:any) => {
                    if (element.NombreTipo == dato.name) {
                        this.InstructivosService.deletefile(res._id, dato.name).subscribe();
                    }
                });
            });
        }
    
        const validNames = [
            'Estado del Arte', 
            'Resultados Previos', 
            'Resultados Esperados', 
            'Metodologia', 
            'Marco Conceptual', 
            'Resumen'
        ];
    
        if (validNames.includes(dato.name)) {
            this.complementos.push(dato.name);
        }
    }
    

}
