import { Component } from '@angular/core';
import { Store } from '@ngrx/store';
import { Observable } from 'rxjs';
import { AsyncPipe } from '@angular/common';
import { Nieto } from "../nieto/nieto";
import { multiply, divide } from '../contador.actions';
import { selectContadorState, AppState } from '../contador.selectors';

@Component({
  selector: 'app-hijo',
  imports: [Nieto, AsyncPipe],
  templateUrl: './hijo.html',
})
export class Hijo {

  contador$: Observable<number>;

  constructor(private store: Store<AppState>) {
    this.contador$ = this.store.select(selectContadorState);
  }

  multiplicar() {
    this.store.dispatch(multiply({ numero: 3 }));
  }

  dividir() {
    this.store.dispatch(divide({ numero: 2 }));
  }
}
