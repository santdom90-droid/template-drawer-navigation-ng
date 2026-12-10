import { Injectable } from '@angular/core';

export interface Noticia {
  id: number;
  titulo: string;
  categoria: string;
}

@Injectable({
  providedIn: 'root',
})
export class NoticiasService {
  private noticias: Noticia[] = [
    { id: 1, titulo: 'Lanzamiento de app móvil', categoria: 'Tecnología' },
    { id: 2, titulo: 'Actualización de NativeScript', categoria: 'Desarrollo' },
    { id: 3, titulo: 'Diseño de interfaces con Flexbox', categoria: 'UI/UX' },
  ];

  obtenerNoticias(): Noticia[] {
    return this.noticias;
  }

  agregarNoticiaAleatoria(): Noticia {
    const nuevoId = this.noticias.length + 1;
    const nueva: Noticia = {
      id: nuevoId,
      titulo: `Noticia actualizada #${nuevoId}`,
      categoria: 'General',
    };
    this.noticias.unshift(nueva);
    return nueva;
  }
}
