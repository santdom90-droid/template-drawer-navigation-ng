import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class NoticiasService {
  private noticias: string[] = [
    'Novedad 1: Proyecto NativeScript con Angular',
    'Novedad 2: Navegación configurada en Side Drawer',
    'Novedad 3: Estilos personalizados por plataforma',
  ];

  obtenerNoticias(): string[] {
    return this.noticias;
  }
}

