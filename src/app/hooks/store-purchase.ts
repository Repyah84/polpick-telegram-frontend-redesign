import { useContext } from "react";
import { StoreStateContext } from "../contexts/store";

export const useStorPurchase = () => {
  const context = useContext(StoreStateContext);

  if (context === null) {
    throw new Error("Store purchase context is not provide");
  }

  const { storeData, setStoreData } = context;

  const buyPurchase = (id: string) => {
    console.log("buyPurchase", id);
  };

  return { storeData, setStoreData, buyPurchase };
};
