import { createContext, Dispatch, SetStateAction } from "react";

export interface ContextVisibility {
  isVisible: boolean;
  setIsVisible: Dispatch<SetStateAction<boolean>>;
}

export const VisibilityStateContext = createContext<ContextVisibility | null>(
  null
);
