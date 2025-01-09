import { DetailedHTMLProps, HTMLAttributes } from "react";
import { mergeClassNames } from "../../../libs/spinner/utils";

import coin from "../../../../assets/img/webp/coin.webp";

import style from "./Progress.module.scss";

type Props = DetailedHTMLProps<
  HTMLAttributes<HTMLDivElement>,
  HTMLDivElement
> & {
  readonly currentValue: number;
  readonly maxValue: number;
};

export const PopupAutopilotProgress = ({
  currentValue,
  maxValue,
  className,
  ...props
}: Props) => {
  return (
    <div
      {...props}
      className={mergeClassNames(style.popupAutopilotProgress, className)}
    >
      <img
        className={style.image}
        width={28}
        height={28}
        src={coin}
        alt="Coin"
      />

      <span className={style.currentValue}>{currentValue}/</span>

      <span className={style.maxValue}>{maxValue}</span>
    </div>
  );
};
