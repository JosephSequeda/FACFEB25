
import { Injectable } from '@angular/core';
import { AuthService } from './auth.service'; // Importa tu servicio de autenticación
import { MenuItem } from 'src/app/shared/models/menu-model';
import { Observable, of } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class MenuService {
  constructor(private authService: AuthService) {}

  getMenuItems(): Observable<MenuItem[]> {

    const allMenuItems: MenuItem[] = [

      ////MENU PARA ADMINISTRADOR
      
      {icon:'home',  label: 'Dashboard', route: '/dashboard', requiredPermission: 'view.dashboard'},
      {icon: 'people_alt', label: 'Usuarios', route: '/dashboard/usuarios', requiredPermission: 'view.manage-users'},              

      {icon: 'list', label: 'Proyectos', route: '/dashboard/proyectos-en-el-sistema', requiredPermission: 'view.manage-users'},
                   
      {icon: 'date_range', label: 'Convenios', route: '/dashboard/convenios', requiredPermission:'view.manage-convenios'},
      {icon: 'table', label: 'Tabla de Honorarios', route: '/dashboard/honorarios', requiredPermission:'view.manage-honorarios'},      
      {icon: 'assured_workload', label: 'Centros de investigacion', route: '/dashboard/centros-de-investigacion', requiredPermission:'view.manage-centros-investigacion'},
      {icon: 'business', label: 'Unidades', route: '/dashboard/unidades', requiredPermission:'view.manage-unidades'},

      
      /// MENU PARA INVESTIGADORES     
      {icon: 'addchart', label: 'Formular Proyectos', route: '/dashboard/formulacion-de-convenios', requiredPermission:'view.formular-convenios'},
      {icon:'help_outline',  label: 'Necesidades', route: '/dashboard/necesidades', requiredPermission: 'view.manage-necesidades'},
      //{icon: 'text_snippet', label: 'Instructivos', route: '/dashboard/lista-de-instructivos', requiredPermission:'view.manage-instructivos'},
      {icon: 'table', label: 'Proyectos', route: '/dashboard/mis-proyectos', requiredPermission:'view.manage-proyectos'},
      {icon: 'list', label: 'Lista de Seguimientos', route: '/dashboard/lista-de-seguimientos', requiredPermission:'view.manage-seguimientos'},          
      {icon: 'sell', label: 'Bienes/Servicios', route: '/dashboard/bienes-servicios', requiredPermission:'view.manage-bienes'},
      {icon: 'table', label: 'Evaluacion', route: '/dashboard/evaluacion-de-proyectos', requiredPermission:'view.manage-evaluacion'},      
      
      
      {icon: 'text_snippet', label: 'Propiedad Intelectual', route: '/dashboard/propiedad-intelectual', requiredPermission:'view.manage-propiedad-i'},
      {icon: 'stars', label: 'Premiar Investigador', route: '/dashboard/premiar-investigador', requiredPermission:'view.manage-premiar-inv'},
      {icon: 'local_activity', label: 'Premios Otorgados', route: '/dashboard/premios-otorgados', requiredPermission:'view.manage-premios'},
    


      {icon: 'border_color', label: 'Firmas', route: '/dashboard/firmas', requiredPermission:'view.manage-firmas'},
      {icon: 'vpn_key', label: 'Finalizar Proyectos', route: '/dashboard/finalizar-proyectos', requiredPermission:'view.manage-finalizar-proyectos'},


    ];

    const userPermissions = this.authService.loadPermissions(); // Asume que este método te da los permisos del usuario

    const filteredItems = allMenuItems.filter(item => 
      !item.requiredPermission || userPermissions.includes(item.requiredPermission)
    );

    return of(filteredItems);
  }
}