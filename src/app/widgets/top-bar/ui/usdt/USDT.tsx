import { DetailedHTMLProps, HTMLAttributes } from "react";
import { mergeClassNames } from "../../../../libs/spinner/utils";
import { BoxComponent } from "../../../../components/box/Box";
import { useNavigate } from "react-router-dom";
import { PolPickPages } from "../../../../types/pages.enum";
import { CountAnimation } from "../../../../components/count-animation/CountAnimation";
import { WalletPageState } from "../../../../types/wallet/wallet-page-state";
import { useGames } from "../../../../hooks/games";

import image from "../../../../../assets/img/webp/USDT.webp";
import walletImage from "../../../../../assets/img/svg/wallet.svg";

import style from "./USDT.module.scss";

type Props = DetailedHTMLProps<
  HTMLAttributes<HTMLDivElement>,
  HTMLDivElement
> & {
  readonly value: number;
};
export const USDT = ({ value, className, ...props }: Props) => {
  const navigate = useNavigate();

  const { gameIsRun } = useGames();

  const onOpenWalletClick = () => {
    if (gameIsRun !== null) {
      return;
    }

    navigate(PolPickPages.WALLET, {
      state: { openPopup: true } satisfies WalletPageState,
    });
  };

  return (
    <div className={mergeClassNames(style.usdt, className)} {...props}>
      <BoxComponent
        boxColor="greenWhite"
        boxContent={
          <div onClick={onOpenWalletClick} className={style.usdtContent}>
            <div className={style.imageContainer}>
              <img className={style.image} src={image} />
            </div>

            <CountAnimation duration={2000} value={value} />

            <img
              width={16}
              height={21}
              className={style.walletImage}
              src={walletImage}
            />
          </div>
        }
      />
    </div>
  );
};
