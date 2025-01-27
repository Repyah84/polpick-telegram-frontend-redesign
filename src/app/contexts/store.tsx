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
  storeData: PolpickStorePurchase[] | null;
  setStoreData: Dispatch<SetStateAction<PolpickStorePurchase[] | null>>;
}

export const StoreStateContext = createContext<ContextState | null>(null);

export const StoreContext = memo(({ children }: { children: ReactNode }) => {
  const [storeData, setStoreData] = useState<PolpickStorePurchase[] | null>(
    null
  );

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
