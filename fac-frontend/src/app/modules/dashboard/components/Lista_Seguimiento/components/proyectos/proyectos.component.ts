import {Component, Inject, OnInit} from '@angular/core';
import {MatDialogRef, MAT_DIALOG_DATA} from '@angular/material/dialog';
import { ProjectService } from 'src/app/core/services/project.service';
import { AuthService } from 'src/app/core/services/auth.service';

@Component({
    selector: 'app-proyectos',
    templateUrl: './proyectos.component.html',
    styleUrls: ['./proyectos.component.scss']
})
export class ProyectosComponent implements OnInit {

    public displayedColumns: string[] = ['Titulo', 'Investigador', 'Gestor', 'acciones'];
    public dataSource = [];    

    constructor(
        @Inject(MAT_DIALOG_DATA) public data: VistaProyectosData,
        private projectService: ProjectService,
        public dialogRef: MatDialogRef<ProyectosComponent>,
        private auth: AuthService
        ) {
    }

    ngOnInit(): void {
        this.getAll(this.data.idConvocatoria);
    }

    getAll(id): void {
        //const {_id} = JSON.parse(localStorage.getItem('user'));
        let usuario;
        this.auth.getUserRole().subscribe({
            next: data => {
                usuario = data.user;
            },              
          });
        
        const newArray = [];
        this.projectService.getIdConv(id)
            .subscribe(response => {
                response.Proyectos.forEach(project => {
                    if (project.UserId._id === usuario._id) {
                        newArray.push(project);
                        this.dataSource = [...newArray];
                    }
                });
            });
    }

    cerrardialog(): void {
        this.dialogRef.close(true);
    }
}

export interface VistaProyectosData {
    idConvocatoria: string;
}
