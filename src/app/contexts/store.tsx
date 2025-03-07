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
import { Astronaut } from "../types/astronaut/astronaut";

export interface ContextState {
  storeData: PolpickStorePurchase[];
  setStoreData: Dispatch<SetStateAction<PolpickStorePurchase[]>>;
  boosters: PolPickStoreCategory[];
  setBoosters: Dispatch<SetStateAction<PolPickStoreCategory[]>>;
  astronaut: Astronaut | null;
  setAstronaut: Dispatch<SetStateAction<Astronaut | null>>;
}

export const StoreStateContext = createContext<ContextState | null>(null);

export const StoreContext = memo(({ children }: { children: ReactNode }) => {
  const [storeData, setStoreData] = useState<PolpickStorePurchase[]>([]);
  const [boosters, setBoosters] = useState<PolPickStoreCategory[]>([]);
  const [astronaut, setAstronaut] = useState<Astronaut | null>(null);

  return (
    <StoreStateContext.Provider
      value={{
        storeData,
        setStoreData,
        boosters,
        setBoosters,
        astronaut,
        setAstronaut,
      }}
    >
      {children}
    </StoreStateContext.Provider>
  );
});
