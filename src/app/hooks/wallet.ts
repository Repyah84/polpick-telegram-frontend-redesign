import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { PopupWithdrawData } from "../widgets/popup-withdraw/PopupWithdraw";
import { usePopup } from "./popup";
import { useTonWallet } from "@tonconnect/ui-react";
import { PopupWithdrawResultData } from "../widgets/popup-withdraw-result/PopupWithdrawResult";
import { WalletPageState } from "../types/wallet/wallet-page-state";
import { useUserInfo } from "./user-info";
import { withdrawUsdt } from "../api/withdraw/withdraw";
import { WithdrawBody } from "../types/withdraw/withdraw-body";
import { useWithdraw } from "./withdraw";

export const useWallet = () => {
  const wallet = useTonWallet();

  const { state } = useLocation();

  const { userData } = useUserInfo();
  const { astronautWithdrawConfig } = useWithdraw();
  const { openPopup } = usePopup();

  const withdrawResult = async (dto: WithdrawBody) => {
    const result = await withdrawUsdt(dto);
    const resultStatus = result === null ? "error" : result.status;

    openPopup({
      type: "withdraw-result",
      data: {
        popupBg: resultStatus === "error" ? "red" : "blue",
        resultType: resultStatus,
      } satisfies PopupWithdrawResultData,
    });
  };

  useEffect(() => {
    const routerState = state as WalletPageState;

    if (
      routerState === null ||
      !routerState.openPopup ||
      wallet === null ||
      userData === null ||
      astronautWithdrawConfig === null
    ) {
      return;
    }

    const {
      astronaut: { level, progress },
      withdrawConfig: { minPriceForWithdraw, astronautLevelForWithdraw },
    } = astronautWithdrawConfig;

    const timer = setTimeout(() => {
      openPopup({
        type: "withdraw",
        data: {
          userLevel: level,
          currencyBalance: userData.usdtBalance,
          minCurrencyValue: minPriceForWithdraw,
          userLevelAllowance: astronautLevelForWithdraw,
          userLevelProgress: progress,
        } satisfies PopupWithdrawData,
        action: (value) => withdrawResult(value as WithdrawBody),
      });
    }, 300);

    return () => {
      clearTimeout(timer);
    };
  }, [state, astronautWithdrawConfig, wallet]);

  return { wallet };
};
