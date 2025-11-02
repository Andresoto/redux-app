import { createFeatureSelector, createSelector } from '@ngrx/store';

export interface AppState {
  contador: number;
}

// Selector para obtener el estado del contador
export const selectContadorState = createFeatureSelector<number>('contador');

// Selector derivado (opcional, pero muestra la estructura para selectores más complejos)
export const selectContador = createSelector(
  selectContadorState,
  (contador) => contador
);

// Selectores adicionales para casos más complejos (ejemplo)
export const selectContadorDoubled = createSelector(
  selectContadorState,
  (contador) => contador * 2
);

export const selectIsPositive = createSelector(
  selectContadorState,
  (contador) => contador > 0
);
