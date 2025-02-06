import { DetailedHTMLProps, HTMLAttributes } from "react";
import { mergeClassNames } from "../../../../libs/spinner/utils";
import { BoxComponent } from "../../../../components/box/Box";
import { WalletConnectBg } from "../connect-bg/WalletConnectBg";
import { ButtonCommon } from "../../../../components/button-common/ButtonCommon";
import { usePopup } from "../../../../hooks/popup";
import { PopupWithdrawData } from "../../../../widgets/popup-withdraw/PopupWithdraw";

import style from "./WalletConnect.module.scss";

type Props = DetailedHTMLProps<HTMLAttributes<HTMLDivElement>, HTMLDivElement>;

export const WalletConnect = ({ className, ...props }: Props) => {
  const { openPopup } = usePopup();

  const onPopupOpen = () => {
    openPopup({
      type: "withdraw",
      data: {
        currencyBalance: 30,
        minCurrencyValue: 10,
        userLevel: 7,
        userLevelAllowance: 5,
        userLevelProgress: 70,
      } satisfies PopupWithdrawData,
    });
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

              <span className={style.walletId}>hh23298sdfi95msf9e3i4o9ipa</span>
            </div>

            <WalletConnectBg className={style.bg} />
          </div>
        }
      />

      <div className={style.action}>
        <ButtonCommon onClick={onPopupOpen} buttonColor="primary">
          <span>edit</span>
        </ButtonCommon>

        <ButtonCommon buttonColor="primary">
          <span>copy</span>
        </ButtonCommon>
      </div>
    </div>
  );
};
