import { ReactNode } from "react";

import style from "./PopupDailyReward.module.scss";

type Props = {
  readonly image: ReactNode;
  readonly value: number;
};

export const PopupDailyReward = ({ image, value }: Props) => {
  return (
    <div className={style.popupDailyReward}>
      <div className={style.imageContainer}>{image}</div>+{value}
    </div>
  );
};
