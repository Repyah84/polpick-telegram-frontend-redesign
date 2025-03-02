import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { PopupWithdrawData } from "../widgets/popup-withdraw/PopupWithdraw";
import { usePopup } from "./popup";
import { useTonWallet } from "@tonconnect/ui-react";
import { PopupWithdrawResultData } from "../widgets/popup-withdraw-result/PopupWithdrawResult";
import { WalletPageState } from "../types/wallet/wallet-page-state";
import { useUserInfo } from "./user-info";
import { withdrawUsdt } from "../api/withdraw/withdraw";
import { WithdrawBody } from "../api/withdraw/withdraw-body";

export const useWallet = () => {
  const { state } = useLocation();
  const { userData } = useUserInfo();

  const { openPopup } = usePopup();

  const wallet = useTonWallet();

  const withdrawResult = async (dto: WithdrawBody) => {
    const result = await withdrawUsdt(dto);

    if (result === null) {
      throw new Error("Error while withdrawing usdt.");
    }

    openPopup({
      type: "withdraw-result",
      data: {
        popupBg: result.status === "error" ? "red" : "blue",
        resultType: result.status,
      } satisfies PopupWithdrawResultData,
    });
  };

  useEffect(() => {
    const routerState = state as WalletPageState;

    if (routerState === null || !routerState.openPopup || wallet === null) {
      return;
    }

    const timer = setTimeout(() => {
      openPopup({
        type: "withdraw",
        data: {
          userLevel: 6,
          currencyBalance: userData?.usdtBalance || 0,
          minCurrencyValue: userData?.minWithdrawAmount || 1,
          userLevelAllowance: 5,
          userLevelProgress: 70,
        } satisfies PopupWithdrawData,
        action: (value) => withdrawResult(value as WithdrawBody),
      });
    }, 300);

    return () => {
      clearTimeout(timer);
    };
  }, [state]);

  return { wallet };
};
