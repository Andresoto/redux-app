import { Component } from '@angular/core';
import { Store } from '@ngrx/store';
import { Observable } from 'rxjs';
import { AsyncPipe } from '@angular/common';
import { reset } from '../contador.actions';
import { selectContadorState, AppState } from '../contador.selectors';

@Component({
  selector: 'app-nieto',
  imports: [AsyncPipe],
  templateUrl: './nieto.html',
})
export class Nieto {

  contador$: Observable<number>;

  constructor(private store: Store<AppState>) {
    this.contador$ = this.store.select(selectContadorState);
  }

  resetContador() {
    this.store.dispatch(reset());
  }

}
