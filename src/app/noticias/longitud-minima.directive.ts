import { Directive, Input } from '@angular/core';
import { AbstractControl, NG_VALIDATORS, ValidationErrors, Validator } from '@angular/forms';

@Directive({
  selector: '[nsLongitudMinima]',
  providers: [
    {
      provide: NG_VALIDATORS,
      useExisting: LongitudMinimaDirective,
      multi: true,
    },
  ],
})
export class LongitudMinimaDirective implements Validator {
  @Input('nsLongitudMinima') minLength: number = 3;

  validate(control: AbstractControl): ValidationErrors | null {
    const valor = control.value || '';
    if (valor.trim().length > 0 && valor.trim().length < this.minLength) {
      return { longitudMinima: true };
    }
    return null;
  }
}
