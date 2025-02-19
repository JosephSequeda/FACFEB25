import { Component, OnInit } from "@angular/core";
import { MenuService } from "src/app/core/services/menu.service";
import { MenuItem } from "src/app/shared/models/menu-model";


@Component({
    selector:'app-menu',
    templateUrl:'./menu.component.html',
    styleUrls: ['./menu.component.scss']
})

export class MenuComponent implements
OnInit{
  menuItems: MenuItem[] = [];

  constructor(private menuService: MenuService) {}

  ngOnInit(): void {
    this.menuService.getMenuItems().subscribe(items => {
      this.menuItems = items;
    });
  }
}