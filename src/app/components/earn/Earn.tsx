import { DetailedHTMLProps, HTMLAttributes, memo } from "react";
import { coin } from "../../layout/app-layout/AppImages";

import style from "./Earn.module.scss";

interface Props
  extends DetailedHTMLProps<HTMLAttributes<HTMLDivElement>, HTMLDivElement> {
  readonly value: number;
}

export const EarnComponent = memo(({ value }: Props) => {
  return (
    <div className={style.earn}>
      <div className={style.imageWrapper}>
        <img className={style.image} src={coin} alt="coin" />
      </div>

      <span>{value ? Math.round(value) : 0}</span>
    </div>
  );
});
