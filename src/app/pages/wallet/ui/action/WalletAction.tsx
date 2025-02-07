import { DetailedHTMLProps, HTMLAttributes } from "react";
import { mergeClassNames } from "../../../../libs/spinner/utils";
import { WalletConnect } from "../connect/WalletConnect";
import { ButtonBigComponent } from "../../../../components/button-big/ButtonBig";
import { useTonConnectUI, useTonWallet } from "@tonconnect/ui-react";

import style from "./WalletAction.module.scss";

type Props = DetailedHTMLProps<HTMLAttributes<HTMLDivElement>, HTMLDivElement>;

export const WalletAction = ({ className, ...props }: Props) => {
  const wallet = useTonWallet();

  const [tonConnectUI] = useTonConnectUI();

  console.log("wallet", wallet, "tonConnectUI", tonConnectUI);

  const onButtonConnectClick = () => {
    tonConnectUI.openModal();
  };

  return (
    <div className={mergeClassNames(style.walletAction, className)} {...props}>
      {wallet !== null ? (
        <WalletConnect className={style.connect} />
      ) : (
        <ButtonBigComponent
          className={style.button}
          buttonColor="primary"
          buttonContent={<span>Connect wallet</span>}
          onClick={onButtonConnectClick}
        />
      )}
    </div>
  );
};
