import { useState } from "react";

export const useAtomicState = <T extends object>(value: T | null) => {
  const [state, setState] = useState<T | null>(value);

  const stateUpdate = (value: Partial<T>) => {
    setState((state) => {
      const mutation = state ?? ({} as T);

      return { ...mutation, ...value };
    });
  };

  return { state, stateUpdate };
};
