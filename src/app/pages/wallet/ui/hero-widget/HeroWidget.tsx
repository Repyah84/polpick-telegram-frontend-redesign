import { DetailedHTMLProps, HTMLAttributes } from "react";
import { mergeClassNames } from "../../../../libs/spinner/utils";

import image from "../../../../../assets/img/svg/wallet/budge.svg";

import style from "./HeroWidget.module.scss";

type Props = DetailedHTMLProps<
  HTMLAttributes<HTMLDivElement>,
  HTMLDivElement
> & {
  readonly value: number;
};

export const HeroWidget = ({ value, className, ...props }: Props) => {
  return (
    <div className={mergeClassNames(style.heroWidget, className)} {...props}>
      <img src={image} className={style.image} />

      <span className={style.balance}>
        {value} <span className={style.balanceTitle}>per hour</span>
      </span>
    </div>
  );
};
