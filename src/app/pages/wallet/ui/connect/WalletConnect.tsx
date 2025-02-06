import { DetailedHTMLProps, HTMLAttributes } from "react";
import { mergeClassNames } from "../../../../libs/spinner/utils";
import { BoxComponent } from "../../../../components/box/Box";
import { WalletConnectBg } from "../connect-bg/WalletConnectBg";
import { ButtonCommon } from "../../../../components/button-common/ButtonCommon";

import style from "./WalletConnect.module.scss";

type Props = DetailedHTMLProps<HTMLAttributes<HTMLDivElement>, HTMLDivElement>;

export const WalletConnect = ({ className, ...props }: Props) => {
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
        <ButtonCommon buttonColor="primary">
          <span>edit</span>
        </ButtonCommon>

        <ButtonCommon buttonColor="primary">
          <span>edit</span>
          copy
        </ButtonCommon>
      </div>
    </div>
  );
};
