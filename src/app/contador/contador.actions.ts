import { createAction, props } from '@ngrx/store';

export const increment = createAction('[Counter] Incrementar');
export const decrement = createAction('[Counter] Decrementar');
export const multiply = createAction('[Counter] Multiplicar', props<{ numero: number }>());
export const divide = createAction('[Counter] Dividir', props<{ numero: number }>());
export const reset = createAction('[Counter] Reset');
export const setValue = createAction('[Counter] Set Value', props<{ value: number }>());
