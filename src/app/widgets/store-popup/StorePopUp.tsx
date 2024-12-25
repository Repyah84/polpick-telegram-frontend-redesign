import { ReactNode } from "react";

import style from "./StorePopUp.module.scss";

interface StorePopUpProps {
  readonly image: ReactNode;
  readonly headTitle: ReactNode;
  readonly items: string[];
  readonly children: ReactNode;
  readonly chip?: ReactNode;
}

export const StorePopUp = ({
  headTitle,
  image,
  items,
  chip,
  children,
}: StorePopUpProps) => {
  return (
    <div className={style.store}>
      <div className={style.imageWrapper}>{image}</div>

      {chip && <div className={style.chip}>{chip}</div>}

      <div className={style.header}>{headTitle}</div>

      {items.map((line, index) => (
        <p key={index} className={style.title}>
          {line}
        </p>
      ))}

      <div className={style.content}>{children}</div>
    </div>
  );
};
