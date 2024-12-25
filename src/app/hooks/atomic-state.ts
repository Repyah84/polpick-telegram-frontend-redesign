import { useState } from "react";

export const useAtomicState = <T extends object>(value: T) => {
  const [state, setState] = useState<T>(value);

  const stateUpdate = (value: Partial<T>) => {
    setState((state) => ({ ...state, ...value }));
  };

  return { state, stateUpdate };
};
