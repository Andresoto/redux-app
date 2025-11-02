import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Hijo } from "./contador/hijo/hijo";

@Component({
  selector: 'app-root',
  imports: [Hijo],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('redux-app');

  contador = signal(10);


  incrementar() {
    this.contador.update((value) => value + 1);
  }

  decrementar() {
    this.contador.update((value) => value - 1);
  }
}
