import { Component, OnInit } from '@angular/core';
import { isAndroid } from '@nativescript/core';
import { RadSideDrawer } from 'nativescript-ui-sidedrawer';
import { Application } from '@nativescript/core';
import { NoticiasService } from './noticias.service';

@Component({
  selector: 'ns-noticias',
  templateUrl: './noticias.component.html',
  styleUrls: ['./noticias.component.css'],
})
export class NoticiasComponent implements OnInit {
  noticias: string[] = [];
  mensajePlataforma: string = 'Ejecutando en otra plataforma';

  constructor(private noticiasService: NoticiasService) {}

  ngOnInit(): void {
    this.noticias = this.noticiasService.obtenerNoticias();

    // Punto 10: Variable modificada exclusivamente en Android
    if (isAndroid) {
      this.mensajePlataforma = 'Ejecutando exclusivamente en Android';
    }
  }

  onDrawerButtonTap(): void {
    const sideDrawer = <RadSideDrawer>Application.getRootView();
    sideDrawer.showDrawer();
  }
}
