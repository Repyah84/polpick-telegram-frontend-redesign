import { DetailedHTMLProps, HTMLAttributes } from "react";
import { mergeClassNames } from "../../../../libs/spinner/utils";
import { PopupWithdrawHeroBg } from "../hero-bg/PopupWithdrawHeroBg";

import image from "../../../../../assets/img/webp/USDT-group.webp";

import style from "./PopupWithdrawHero.module.scss";

type Props = DetailedHTMLProps<
  HTMLAttributes<HTMLDivElement>,
  HTMLDivElement
> & {
  readonly minCurrencyValue: number;
  readonly currency: string;
  readonly currentBalance: number;
};

export const PopupWithdrawHero = ({
  currency,
  currentBalance,
  minCurrencyValue,
  className,
  ...props
}: Props) => {
  return (
    <div
      className={mergeClassNames(style.popupWithdrawHero, className)}
      {...props}
    >
      <PopupWithdrawHeroBg className={style.bg} />

      <div className={style.content}>
        <div className={style.titleContainer}>
          <span className={style.title}>TOTAL TEATHER EARNED</span>

          <span className={style.subTitle}>
            Needs minimum of {minCurrencyValue} {currency} for withdraw
          </span>
        </div>

        <div className={style.balanceContainer}>
          <div className={style.imageWrapper}></div>
          <img className={style.image} src={image} />

          <span className={style.balance}>{currentBalance}</span>
        </div>
      </div>
    </div>
  );
};
