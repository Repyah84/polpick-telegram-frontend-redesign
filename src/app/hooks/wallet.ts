import { useState, useEffect } from "react";
import { useLocation } from "react-router-dom";
import { WalletPageState } from "../types/wallet/wallet-page-state";
import { PopupWithdrawData } from "../widgets/popup-withdraw/PopupWithdraw";
import { usePopup } from "./popup";
import { useTonWallet } from "@tonconnect/ui-react";
import {
  getRandomStatus,
  PopupWithdrawResultData,
} from "../widgets/popup-withdraw-result/PopupWithdrawResult";

export const useWallet = () => {
  const { state } = useLocation();
  const { openPopup } = usePopup();

  const wallet = useTonWallet();

  const [stateData] = useState<WalletPageState | null>(state);

  const withdrawResult = async () => {
    setTimeout(() => {
      const result = getRandomStatus();

      openPopup({
        type: "withdraw-result",
        data: {
          popupBg: result === "error" ? "red" : "blue",
          resultType: result,
        } satisfies PopupWithdrawResultData,
      });
    }, 300);
  };

  useEffect(() => {
    if (stateData === null || wallet === null) {
      return;
    }

    const timer = setTimeout(() => {
      openPopup({
        type: "withdraw",
        data: {
          userLevel: 6,
          currencyBalance: 30,
          minCurrencyValue: 10,
          userLevelAllowance: 5,
          userLevelProgress: 70,
        } satisfies PopupWithdrawData,
        action: withdrawResult,
      });
    }, 300);

    return () => {
      clearTimeout(timer);
    };
  }, []);

  return { wallet };
};
