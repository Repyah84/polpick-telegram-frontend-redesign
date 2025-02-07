import { DetailedHTMLProps, HTMLAttributes } from "react";
import { mergeClassNames } from "../../../../libs/spinner/utils";
import { BoxComponent } from "../../../../components/box/Box";
import { WalletConnectBg } from "../connect-bg/WalletConnectBg";
import { ButtonCommon } from "../../../../components/button-common/ButtonCommon";
import { usePopup } from "../../../../hooks/popup";
import { PopupWithdrawData } from "../../../../widgets/popup-withdraw/PopupWithdraw";
import { useTonAddress } from "@tonconnect/ui-react";
import { getShortExpression } from "../../../../utils/get-short-string-esxpresion";
import { useClipboard } from "../../../../hooks/clipboard";

import style from "./WalletConnect.module.scss";
import {
  getRandomStatus,
  PopupWithdrawResultData,
} from "../../../../widgets/popup-withdraw-result/PopupWithdrawResult";

type Props = DetailedHTMLProps<HTMLAttributes<HTMLDivElement>, HTMLDivElement>;

export const WalletConnect = ({ className, ...props }: Props) => {
  const rawAddress = useTonAddress();

  const { onClipboard } = useClipboard();

  console.log("rawAddress", rawAddress);

  const { openPopup } = usePopup();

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

  const onPopupOpen = () => {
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
  };

  const onCopyClick = () => {
    onClipboard(rawAddress);
  };

  return (
    <div className={mergeClassNames(style.walletConnect, className)} {...props}>
      <BoxComponent
        boxColor="darkBlueDark"
        className={style.box}
        boxContent={
          <div className={style.connectContent}>
            <div className={style.content}>
              <span className={style.contentTitle}>Wallet connected</span>

              <span className={style.walletId}>
                {getShortExpression(rawAddress, 16)}
              </span>
            </div>

            <WalletConnectBg className={style.bg} />
          </div>
        }
      />

      <div className={style.action}>
        <ButtonCommon
          className={style.btnCommon}
          onClick={onPopupOpen}
          buttonColor="primary"
        >
          <span>edit</span>
        </ButtonCommon>

        <ButtonCommon
          className={style.btnCommon}
          onClick={onCopyClick}
          buttonColor="primary"
        >
          <span>copy</span>
        </ButtonCommon>
      </div>
    </div>
  );
};
