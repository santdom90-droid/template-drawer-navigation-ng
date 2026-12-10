import { NgModule, NO_ERRORS_SCHEMA } from '@angular/core';
import { NativeScriptCommonModule } from '@nativescript/angular';
import { NoticiasRoutingModule } from './noticias-routing.module';
import { NoticiasComponent } from './noticias.component';
import { DetalleComponent } from './detalle.component';

@NgModule({
  imports: [NativeScriptCommonModule, NoticiasRoutingModule],
  declarations: [NoticiasComponent, DetalleComponent],
  schemas: [NO_ERRORS_SCHEMA],
})
export class NoticiasModule {}
