import { DetailedHTMLProps, HTMLAttributes, useState } from "react";
import { mergeClassNames } from "../../../../libs/spinner/utils";
import { WalletConnect } from "../connect/WalletConnect";
import { ButtonBigComponent } from "../../../../components/button-big/ButtonBig";

import style from "./WalletAction.module.scss";

type Props = DetailedHTMLProps<HTMLAttributes<HTMLDivElement>, HTMLDivElement>;

export const WalletAction = ({ className, ...props }: Props) => {
  const [connect, setConnect] = useState(false);

  const onButtonConnectClick = () => {
    setConnect(true);
  };

  return (
    <div className={mergeClassNames(style.walletAction, className)} {...props}>
      {connect ? (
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
