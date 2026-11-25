import { StateType } from "../types";

export function changeSign(state: StateType) {
  if (state.currentOperand == null) {
    return state;
  }

  const value = parseFloat(state.currentOperand);
  if (!Number.isFinite(value)) {
    return state;
  }

  const newValue = value === 0 ? 0 : value * -1;
  return {
    ...state,
    currentOperand: newValue.toString(),
  };
}
