import { DetailedHTMLProps, HTMLAttributes, ReactNode } from "react";
import { mergeClassNames } from "../../libs/spinner/utils";

import style from "./Reward.module.scss";

type Props = DetailedHTMLProps<
  HTMLAttributes<HTMLDivElement>,
  HTMLDivElement
> & {
  readonly image: ReactNode;
  readonly value: number | string;
};

export const Reward = ({ image, value, className, ...props }: Props) => {
  return (
    <div
      className={mergeClassNames(style.popupDailyReward, className)}
      {...props}
    >
      <div className={style.imageContainer}>{image}</div>+{value}
    </div>
  );
};
