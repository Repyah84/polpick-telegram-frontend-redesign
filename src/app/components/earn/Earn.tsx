import { memo } from "react";

import iconCoin from "../../../assets/img/svg/coin.svg";

import style from "./Earn.module.scss";

interface Props {
  readonly value: number;
  readonly size?: "sm" | "md";
}

export const EarnComponent = memo(({ value, size = "sm" }: Props) => {
  return (
    <div has-size={size} className={style.earn}>
      <img className={style.image} src={iconCoin} alt="coin" />

      <span>{value ? Math.round(value) : 0}</span>
    </div>
  );
});
