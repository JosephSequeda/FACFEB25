import { Component } from '@angular/core';
import { Router, NavigationEnd, ActivatedRoute, Data } from '@angular/router';
import { Title } from '@angular/platform-browser';
import { filter, switchMap } from 'rxjs/operators';
import { of } from 'rxjs';
import { AuthService } from './core/services/auth.service';


@Component({
  selector: 'app-root',
  template: '<router-outlet></router-outlet>',
})
export class AppComponent {

  constructor(
    private router: Router,
    private activatedRoute: ActivatedRoute,
    private titleService: Title,
    private authService: AuthService
) {
    this.router.events.pipe(
        filter(event => event instanceof NavigationEnd),
        switchMap(() => {
            let currentRoute = this.activatedRoute.firstChild;
            while (currentRoute && currentRoute.firstChild) {
                currentRoute = currentRoute.firstChild;
            }
            return currentRoute && currentRoute.data ? currentRoute.data : of({});
        })
    )
    .subscribe((data: Data) => {
        const title = data && data["title"] ? data["title"] : 'Plataforma de Innovación Abierta';
        this.titleService.setTitle(title);
    });
    
}

}