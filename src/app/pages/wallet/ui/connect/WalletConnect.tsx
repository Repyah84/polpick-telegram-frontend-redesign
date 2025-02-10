import { DetailedHTMLProps, HTMLAttributes } from "react";
import { mergeClassNames } from "../../../../libs/spinner/utils";
import { BoxComponent } from "../../../../components/box/Box";
import { WalletConnectBg } from "../connect-bg/WalletConnectBg";
import { ButtonCommon } from "../../../../components/button-common/ButtonCommon";
import { useTonAddress, useTonConnectUI } from "@tonconnect/ui-react";
import { useClipboard } from "../../../../hooks/clipboard";
import { getShortExpression } from "../../../../utils/get-short-string-expression";

import style from "./WalletConnect.module.scss";
import {
  getRandomStatus,
  PopupWithdrawResultData,
} from "../../../../widgets/popup-withdraw-result/PopupWithdrawResult";

type Props = DetailedHTMLProps<HTMLAttributes<HTMLDivElement>, HTMLDivElement>;

export const WalletConnect = ({ className, ...props }: Props) => {
  const [tonConnectUI] = useTonConnectUI();
  const rawAddress = useTonAddress();

  const { onClipboard } = useClipboard();

  console.log("rawAddress", rawAddress);

  const onCopyClick = () => {
    onClipboard(rawAddress);
  };

  const onDisconnectClick = () => {
    tonConnectUI.disconnect();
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
        <ButtonCommon onClick={onDisconnectClick} buttonColor="primary">
          <span>Disconnect</span>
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
