import { DetailedHTMLProps, HTMLAttributes } from "react";
import { mergeClassNames } from "../../libs/spinner/utils";
import { OrionComponent } from "../orion/Orion";

import tonImage from "../../../assets/img/webp/USDT.webp";

import style from "./PopupWithdrawLayout.module.scss";

type Props = DetailedHTMLProps<HTMLAttributes<HTMLDivElement>, HTMLDivElement>;

export const PopupWithdrawLayout = ({
  className,
  children,
  ...props
}: Props) => {
  return (
    <div
      className={mergeClassNames(style.popupWithdrawLayout, className)}
      {...props}
    >
      <div className={style.imageContainer}>
        <img width={100} className={style.image} src={tonImage} alt="USDT" />

        <OrionComponent
          orionOpacity={0.2}
          orionColor="green"
          orionType="lg"
          className={style.orion}
        />
      </div>

      {children}
    </div>
  );
};
