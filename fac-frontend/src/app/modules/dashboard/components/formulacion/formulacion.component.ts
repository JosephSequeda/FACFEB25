import {Component, OnInit} from '@angular/core';
import { ConvocatoryService } from '../convocatory/services/convocatory.service';
import { Router } from '@angular/router';
import { MatTableDataSource } from '@angular/material/table';
import { MatPaginator } from '@angular/material/paginator';
import {MatSort} from '@angular/material/sort'
import { ViewChild } from '@angular/core';
import { AuthService } from 'src/app/core/services/auth.service';


@Component({
  selector: 'app-formulacion',
  templateUrl: './formulacion.component.html',
  styleUrls: ['./formulacion.component.scss']
})
export class FormulacionComponent implements OnInit {
  public BotonInv: boolean;
  public BotonAdm: boolean;
  public Usuario: any;
  public convocatoriaDefault:string;
  public rows = [];
  public temp = [];

  displayedColumns: string[] = ['nombreConvocatoria', 'descripcion', 'acciones'];
  dataSource = new MatTableDataSource<ConvocatoriaAplanado>();
  @ViewChild(MatSort) sort!: MatSort;
  @ViewChild(MatPaginator) paginator!: MatPaginator;

  constructor(
    private convocatoryServece: ConvocatoryService,private router: Router,
    public authService: AuthService,
  ) { }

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

  private getAll(): void {
    this.convocatoryServece.getall()
    .subscribe( convocatorias => {
      if (convocatorias && convocatorias.length > 0) {
        this.convocatoriaDefault = convocatorias[0]._id;  // Guardar el id del primer elemento
        convocatorias = convocatorias.slice(1);  // Quitar el primer elemento
      }
      // Aplanar los datos
      const convocatoriasAplanados: ConvocatoriaAplanado[] = convocatorias.map(convocatoria => {
        return {
            
          idConvocatoria:convocatoria._id,
          nombreConvocatoria: convocatoria.name,
          descripcion: convocatoria.Descripcion,
          estado: convocatoria.isActive,
        };
      });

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

  formular(id: string): void {
    this.router.navigate(['/dashboard/formular', id]);
  }

}


interface ConvocatoriaAplanado {
    idConvocatoria:string;
    nombreConvocatoria: string;
    descripcion: string;
    estado: boolean;
  }




