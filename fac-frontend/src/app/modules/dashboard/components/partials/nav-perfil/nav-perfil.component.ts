import {Component, OnInit} from '@angular/core';
import { AuthService } from 'src/app/core/services/auth.service';
import { Router } from '@angular/router';
import { Api } from 'src/app/environments/environment';
import { UsersService } from '../../users/services/users.service';
import { switchMap } from 'rxjs/operators';
import { ProfileService } from 'src/app/core/services/profile.service';


@Component({
    selector: 'app-nav-perfil',
    templateUrl: './nav-perfil.component.html',
    styleUrls: ['./nav-perfil.component.scss']
})
export class NavPerfilComponent implements OnInit {
   
    userRole: any;
    environment = Api;
    constructor(
        private authService: AuthService, private router: Router,private users: UsersService, private profileService: ProfileService
    ) {
    }

    ngOnInit(): void {

      this.profileService.userProfileImage$.subscribe(newImageUrl => {
        if (newImageUrl) {
          this.userRole.imagen_perfil_url = newImageUrl;
        }
      });
      
      this.authService.getUserRole()
        .pipe(
          switchMap(data => {
            return this.users.getById(data.user._id);
          })
        )
        .subscribe({
          next: userDetail => {
            this.userRole = userDetail;
          },
          error: error => {
            console.error('Error obteniendo el detalle del usuario', error);
          }
        });
    }


    public logOut(): void {
        this.authService.logout();
        this.router.navigate(['/login/sign-in']);
    }
}
