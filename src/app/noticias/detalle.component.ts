import { Component, OnInit } from '@angular/core';
import { Application, Dialogs, GestureEventData, View, isAndroid } from '@nativescript/core';
import { RouterExtensions } from '@nativescript/angular';
import { RadSideDrawer } from 'nativescript-ui-sidedrawer';
import { Toasty } from '@triniwiz/nativescript-toasts';
import { Noticia, NoticiasService } from './noticias.service';

@Component({
  selector: 'ns-noticias',
  templateUrl: './noticias.component.html',
  styleUrls: ['./noticias.component.css'],
})
export class NoticiasComponent implements OnInit {
  noticias: Noticia[] = [];
  textoBusqueda: string = '';
  mensajePlataforma: string = 'Ejecutando en otra plataforma';

  constructor(
    private noticiasService: NoticiasService,
    private routerExtensions: RouterExtensions
  ) {}

  ngOnInit(): void {
    this.noticias = this.noticiasService.obtenerNoticias();
    if (isAndroid) {
      this.mensajePlataforma = 'Ejecutando exclusivamente en Android';
    }
  }

  get noticiasFiltradas(): Noticia[] {
    if (!this.textoBusqueda.trim()) {
      return this.noticias;
    }
    return this.noticias.filter((n) =>
      n.titulo.toLowerCase().includes(this.textoBusqueda.toLowerCase())
    );
  }

  // Punto 2: Navegación al detalle con RouterExtensions.navigate
  irADetalle(noticia: Noticia): void {
    this.routerExtensions.navigate(['/noticias/detalle']);
  }

  // Punto 3: Pull to refresh para agregar elementos nuevos
  onPullToRefresh(args: any): void {
    const pullRefresh = args.object;
    setTimeout(() => {
      const nueva = this.noticiasService.agregarNoticiaAleatoria();
      pullRefresh.refreshing = false;
      this.mostrarToast(`Agregada: ${nueva.titulo}`);
    }, 800);
  }

  // Punto 4: Diálogo action para modificar categoría del objeto
  cambiarCategoria(noticia: Noticia): void {
    Dialogs.action({
      title: 'Seleccionar Categoría',
      message: `Elige una categoría para "${noticia.titulo}"`,
      cancelButtonText: 'Cancelar',
      actions: ['Tecnología', 'Deportes', 'Cultura', 'Ciencia'],
    }).then((seleccion) => {
      if (seleccion && seleccion !== 'Cancelar') {
        noticia.categoria = seleccion;
        // Punto 5: Toast notificando al usuario
        this.mostrarToast(`Categoría cambiada a: ${seleccion}`);
      }
    });
  }

  // Punto 5: Notificación Toast
  mostrarToast(mensaje: string): void {
    new Toasty({ text: mensaje }).show();
  }

  // Puntos 8 y 9: Detección de gestos + Animación (rotación)
  onGestoAnimado(args: GestureEventData): void {
    const vista = args.object as View;
    vista
      .animate({
        rotate: 360,
        duration: 600,
      })
      .then(() => {
        vista.rotate = 0;
        this.mostrarToast('¡Gesto detectado y animación completada!');
      });
  }

  onDrawerButtonTap(): void {
    const sideDrawer = <RadSideDrawer>Application.getRootView();
    sideDrawer.showDrawer();
  }
}
