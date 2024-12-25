import { memo } from "react";

import style from "./SlotItem.module.scss";

interface PropsBase {
  readonly width: number;
  readonly height: number;
}

interface Props extends PropsBase {
  readonly value: string[];
}

export const SlotItem = memo(({ width, height, value }: Props) => {
  return (
    <div className={style.slotItem}>
      {value.map((item, index) => (
        <div
          key={index}
          style={{
            width: `${width}px`,
            height: `${height}px`,
          }}
          className={style.imageWrapper}
        >
          <img className={style.image} src={item} />
        </div>
      ))}
    </div>
  );
});
