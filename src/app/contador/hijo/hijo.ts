import { Component } from '@angular/core';
import { Store } from '@ngrx/store';
import { Observable } from 'rxjs';
import { AsyncPipe } from '@angular/common';
import { Nieto } from "../nieto/nieto";
import { multiply, divide, reset } from '../contador.actions';

interface AppState {
  contador: number;
}

@Component({
  selector: 'app-hijo',
  imports: [Nieto, AsyncPipe],
  templateUrl: './hijo.html',
})
export class Hijo {

  contador$: Observable<number>;

  constructor(private store: Store<AppState>) {
    this.contador$ = this.store.select('contador');
  }

  multiplicar() {
    this.store.dispatch(multiply());
  }

  dividir() {
    this.store.dispatch(divide());
  }

  resetContador() {
    this.store.dispatch(reset());
  }
}
