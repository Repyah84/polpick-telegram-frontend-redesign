import { useContext, useState } from "react";
import { StoreStateContext } from "../contexts/store";
import { useTelegramSdk } from "./telegramSdk";
import { storeBuyItem } from "../api/store/store-buy-item";

export const useStorPurchase = () => {
  const context = useContext(StoreStateContext);

  if (context === null) {
    throw new Error("Store purchase context is not provide");
  }

  const { storeData, setStoreData } = context;

  const [purchasePending, setPurchasePending] = useState(false);

  const { openInvoiceLink } = useTelegramSdk();

  const buyPurchase = async (id: string) => {
    if (purchasePending) {
      return;
    }

    setPurchasePending(true);

    const invoiceLink = await storeBuyItem(id);

    setPurchasePending(false);

    if (invoiceLink === null) {
      return;
    }

    openInvoiceLink(invoiceLink.link, () => {});
  };

  return { storeData, purchasePending, setStoreData, buyPurchase };
};
