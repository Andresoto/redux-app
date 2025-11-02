import { Component, signal } from '@angular/core';
import { Store } from '@ngrx/store';
import { Observable } from 'rxjs';
import { AsyncPipe } from '@angular/common';
import { Hijo } from "./contador/hijo/hijo";
import { increment, decrement } from './contador/contador.actions';
import { selectContadorState, AppState } from './contador/contador.selectors';

@Component({
  selector: 'app-root',
  imports: [Hijo, AsyncPipe],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('redux-app');

  contador$: Observable<number>;

  constructor(private store: Store<AppState>) {
    this.contador$ = this.store.select(selectContadorState);
  }

  incrementar() {
    this.store.dispatch(increment());
  }

  decrementar() {
    this.store.dispatch(decrement());
  }
}
