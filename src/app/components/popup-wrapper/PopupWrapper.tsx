import { CSSProperties, ReactNode } from "react";
import { ButtonIconComponent } from "../button-icon/ButtonIcon";
import { getPopUpWrapperHeader } from "./utils/get-header";
import { HeaderColor } from "./types/header-color";

import cross from "../../../assets/img/svg/cross.svg";

import style from "./PopupWrapper.module.scss";

interface Props {
  readonly children: ReactNode;
  readonly wrapperColor: HeaderColor;
  readonly fill?: boolean;
  readonly top?: number;
  readonly bottom?: number;
  readonly closeFn?: () => void;
}

export const PopupWrapper = ({
  children,
  wrapperColor,
  bottom = 0,
  top = 0,
  fill = false,
  closeFn,
}: Props) => {
  return (
    <div
      has-color={wrapperColor}
      is-fill={fill.toString()}
      style={
        {
          "--polpick-popup-mt": `${top}px`,
          "--polpick-popup-mb": `${bottom}px`,
        } as CSSProperties
      }
      className={style.popupWrapper}
    >
      <img className={style.image} src={getPopUpWrapperHeader(wrapperColor)} />

      {closeFn !== undefined && (
        <div className={style.buttonWrapper}>
          <ButtonIconComponent
            btnType="limpid"
            btnSize="content"
            onClick={closeFn}
          >
            <img width={20} height={20} src={cross} alt="cross" />
          </ButtonIconComponent>
        </div>
      )}

      <div className={style.content}>{children}</div>
    </div>
  );
};
