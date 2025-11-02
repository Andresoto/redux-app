import { createReducer, on } from "@ngrx/store";
import { increment, decrement, multiply, divide, reset, setValue } from "./contador.actions";

export const contadorReducer = createReducer(
  0, // estado inicial
  on(increment, (state) => state + 1),
  on(decrement, (state) => state - 1),
  on(multiply, (state) => state * 2),
  on(divide, (state) => Math.floor(state / 2)),
  on(reset, () => 0),
  on(setValue, (state, { value }) => value)
);
