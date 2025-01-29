import {
  createContext,
  Dispatch,
  memo,
  ReactNode,
  SetStateAction,
  useState,
} from "react";
import { PolpickStorePurchase } from "../types/store/purchase";

export interface ContextState {
  storeData: PolpickStorePurchase[];
  setStoreData: Dispatch<SetStateAction<PolpickStorePurchase[]>>;
}

export const StoreStateContext = createContext<ContextState | null>(null);

export const StoreContext = memo(({ children }: { children: ReactNode }) => {
  const [storeData, setStoreData] = useState<PolpickStorePurchase[]>([]);

  return (
    <StoreStateContext.Provider
      value={{
        storeData,
        setStoreData,
      }}
    >
      {children}
    </StoreStateContext.Provider>
  );
});
