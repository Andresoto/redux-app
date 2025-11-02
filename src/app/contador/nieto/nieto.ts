import { Component, input, output } from '@angular/core';

@Component({
  selector: 'app-nieto',
  imports: [],
  templateUrl: './nieto.html',
})
export class Nieto {

  contador = input.required<number>();
  cambioContador = output<number>();

  reset() {
    this.cambioContador.emit(0);
  }

}
