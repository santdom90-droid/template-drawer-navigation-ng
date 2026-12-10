import { NgModule, NO_ERRORS_SCHEMA } from '@angular/core';
import { NativeScriptCommonModule, NativeScriptFormsModule, registerElement } from '@nativescript/angular';
import { PullToRefresh } from '@nativescript-community/ui-pulltorefresh';
import { NoticiasRoutingModule } from './noticias-routing.module';
import { NoticiasComponent } from './noticias.component';
import { DetalleComponent } from './detalle.component';
import { LongitudMinimaDirective } from './longitud-minima.directive';

registerElement('PullToRefresh', () => PullToRefresh);

@NgModule({
  imports: [
    NativeScriptCommonModule,
    NativeScriptFormsModule,
    NoticiasRoutingModule,
  ],
  declarations: [
    NoticiasComponent,
    DetalleComponent,
    LongitudMinimaDirective,
  ],
  schemas: [NO_ERRORS_SCHEMA],
})
export class NoticiasModule {}
