import { Component, input, output } from '@angular/core';
import { Nieto } from "../nieto/nieto";

@Component({
  selector: 'app-hijo',
  imports: [Nieto],
  templateUrl: './hijo.html',
})
export class Hijo {

  contador = input.required<number>();
  cambioContador = output<number>();

  multiplicar() {
    this.cambioContador.emit(this.contador() * 2);
  }

  dividir() {
    this.cambioContador.emit(this.contador() / 2);
  }

  reset() {
    this.cambioContador.emit(0);
  }
}
