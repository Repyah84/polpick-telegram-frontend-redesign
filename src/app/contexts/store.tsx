import {
  createContext,
  Dispatch,
  memo,
  ReactNode,
  SetStateAction,
  useState,
} from "react";
import { PolpickStorePurchase } from "../types/store/purchase";
import { PolPickStoreCategory } from "../types/store/category";

export interface ContextState {
  storeData: PolpickStorePurchase[];
  setStoreData: Dispatch<SetStateAction<PolpickStorePurchase[]>>;
  boosters: PolPickStoreCategory[];
  setBoosters: Dispatch<SetStateAction<PolPickStoreCategory[]>>;
}

export const StoreStateContext = createContext<ContextState | null>(null);

export const StoreContext = memo(({ children }: { children: ReactNode }) => {
  const [storeData, setStoreData] = useState<PolpickStorePurchase[]>([]);
  const [boosters, setBoosters] = useState<PolPickStoreCategory[]>([]);

  return (
    <StoreStateContext.Provider
      value={{
        storeData,
        setStoreData,
        boosters,
        setBoosters,
      }}
    >
      {children}
    </StoreStateContext.Provider>
  );
});
