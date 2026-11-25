import { StateType } from "../types";

const MAX_SAFE_INTEGER = Number.MAX_SAFE_INTEGER;
const MAX_LENGTH = 15; // Ограничение на максимальную длину числа

export function addDigit(
  state: StateType,
  payload: { digit?: string } | undefined
) {
  const digit = payload?.digit;
  if (digit == null || (!/^\d$/.test(digit) && digit !== ".")) {
    return state;
  }

  if (state.overwrite) {
    const operand = digit === "." ? "0." : digit;
    return {
      ...state,
      currentOperand: operand,
      overwrite: false,
    };
  }

  if (digit === "0" && state.currentOperand === "0") {
    return state;
  }

  if (digit === "." && state.currentOperand.includes(".")) {
    return state;
  }

  if (state.currentOperand.length >= MAX_LENGTH) {
    return state;
  }

  const newOperand =
    state.currentOperand === "0" && digit !== "."
      ? digit
      : `${state.currentOperand || ""}${digit}`;

  if (Math.abs(Number(newOperand)) > MAX_SAFE_INTEGER) {
    return state;
  }

  return {
    ...state,
    currentOperand: newOperand,
  };
}
