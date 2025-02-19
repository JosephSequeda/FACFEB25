import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { MatAutocompleteModule } from '@angular/material/autocomplete';
import { InvCenterService } from 'src/app/core/services/inv-center.service';
import { UsersService } from 'src/app/core/services/users.service';
import { finalize, map, startWith, debounceTime } from 'rxjs/operators';
import { MatDialog } from '@angular/material/dialog';
import { Observable } from 'rxjs';
import { UnidadService } from 'src/app/core/services/unidad.service';
import Swal from 'sweetalert2';
import { UserModel } from 'src/app/shared/models/user.model';


@Component({
  selector: 'app-unidades-home',
  templateUrl: './unidades-home.component.html',
  styleUrls: ['./unidades-home.component.scss']
})

export class UnidadesHomeComponent implements OnInit {

  public LIST = 'Listado de Unidades';
  public MESSAGE_LIST = 'A continuación se muestra el Listado de las Unidades activas o disponibles';
  public displayedColumns1: string[] = ['name', 'ubicacion', 'rResponsable', 'comandante', 'acciones'];
  public unidades: { name: string }[] = [];
  public Responsables: UserModel[] = [];
  public Comandantes: UserModel[] = [];  
  public name = '';
  public ubicacion = '';
  public rResponsable: any;
  public comandante: any;
  public centrosForm: FormGroup;
  

  constructor(
    private unidadService: UnidadService,
    private fb: FormBuilder,
    private usersService: UsersService) {
      this.centrosForm = this.fb.group({
        name: new FormControl(''),
        ubicacion: new FormControl(''),
        rResponsable: new FormControl(''),
        comandante: new FormControl(''),
      });
  }

  ngOnInit(): void {
    this.getUnidades();
    this.getUsers();
  }



  public removeUnidad(id: string): void {
    this.unidadService.removeUnidad(id)
      .pipe(finalize(() => this.getUnidades()))
      .subscribe(nuevoCentro => { });
  }

  public addUnidad(): void {
    if (this.centrosForm) {
  
    const name = this.centrosForm?.get('name')?.value;
    const ubicacion = this.centrosForm?.get('ubicacion')?.value;
    const rResponsable = this.centrosForm?.get('rResponsable')?.value;
    const comandante = this.centrosForm?.get('comandante')?.value;

    let condicion = true;
    this.unidades.forEach(unidad => {
      if(name === unidad.name){
        condicion = false;
        console.log('El nombre de la unidad ya existe');
        Swal.fire({
          icon: 'error',
          title: 'Oops...',
          text: 'Algo ha salido mal!',
          footer: '<a href="">El nombre de la Unidad ya existe</a>'
        });
      }
    });

    if (name && ubicacion && rResponsable && comandante && condicion) {
      this.unidadService.createUnidad(name, ubicacion, rResponsable._id, comandante._id)
        .pipe(finalize(() => this.getUnidades()))
        .subscribe(() => {
          // Reset del formulario o limpiar valores específicos
          this.centrosForm.reset();
        });
    }
  }
}


  private getUnidades(): void {
    this.unidadService.getAll()
      .subscribe(unidad => {        
        // @ts-ignore
        this.unidades = unidad.unidades;
      });
  }

  private getUsers(): void {
    this.usersService.getAllFilterUnidad()
      .subscribe((users: UserModel[]) => { 
        this.Responsables = [];
        users.map(user => {
          if (user.role && typeof user.role === 'object' && user.role.name === 'Responsable') {
            this.Responsables.push(user);
          }
          if (user.role && typeof user.role === 'object' && user.role.name === 'Comandante') {
            this.Comandantes.push(user);
          }
        });
      });
  }

}
