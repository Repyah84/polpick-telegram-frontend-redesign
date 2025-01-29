import { useContext } from "react";
import { StoreStateContext } from "../contexts/store";
import { useTelegramSdk } from "./telegramSdk";
import { storeBuyItem } from "../api/store/store-buy-item";

export const useStorPurchase = () => {
  const context = useContext(StoreStateContext);
  const { openInvoiceLink } = useTelegramSdk();

  if (context === null) {
    throw new Error("Store purchase context is not provide");
  }

  const { storeData, setStoreData } = context;

  const buyPurchase = async (id: string) => {
    const invoiceLink = await storeBuyItem(id);

    if (invoiceLink === null) {
      return;
    }

    openInvoiceLink(invoiceLink.link, () => {});
  };

  return { storeData, setStoreData, buyPurchase };
};
