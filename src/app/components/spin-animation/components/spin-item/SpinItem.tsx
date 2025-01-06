import { CSSProperties, ReactNode } from "react";

import style from "./SpinItem.module.scss";

interface Props {
  readonly delay?: number;
  readonly value?: number[];
  readonly items?: ReactNode[];
}

export const SpinItemComponent = ({ value, delay = 0, items }: Props) => {
  const list = items || value?.toString().split("") || [];

  return (
    <div className={style.spinItem}>
      <span className={style.base}>0</span>

      <div
        style={
          {
            "--polpick-spin-animation-delay": `${delay}ms`,
          } as CSSProperties
        }
        className={style.item}
      >
        {list.map((item, index) => (
          <span className={style.itemContent} key={index}>
            {item}
          </span>
        ))}
      </div>
    </div>
  );
};
