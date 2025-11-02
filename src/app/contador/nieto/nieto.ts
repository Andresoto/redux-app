import { Component, output } from '@angular/core';
import { Store } from '@ngrx/store';
import { Observable } from 'rxjs';
import { AsyncPipe } from '@angular/common';
import { reset } from '../contador.actions';

interface AppState {
  contador: number;
}

@Component({
  selector: 'app-nieto',
  imports: [AsyncPipe],
  templateUrl: './nieto.html',
})
export class Nieto {

  contador$: Observable<number>;
  cambioContador = output<void>();

  constructor(private store: Store<AppState>) {
    this.contador$ = this.store.select('contador');
  }

  resetContador() {
    this.store.dispatch(reset());
    this.cambioContador.emit();
  }

}
