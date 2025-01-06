import { CSSProperties, ReactNode } from "react";
import { ButtonIconComponent } from "../button-icon/ButtonIcon";

import cross from "../../../assets/img/svg/cross.svg";

import style from "./PopupWrapper.module.scss";

interface Props {
  readonly children: ReactNode;
  readonly fill?: boolean;
  readonly top?: number;
  readonly bottom?: number;
  readonly closeFn?: () => void;
}

export const PopupWrapper = ({
  children,
  bottom = 70,
  top = 30,
  fill = false,
  closeFn,
}: Props) => {
  return (
    <div
      is-fill={fill.toString()}
      style={
        {
          "--polpick-popup-mt": `${top}px`,
          "--polpick-popup-mb": `${bottom}px`,
        } as CSSProperties
      }
      className={style.popupWrapper}
    >
      {closeFn !== undefined && (
        <div className={style.buttonWrapper}>
          <ButtonIconComponent onClick={closeFn}>
            <img width={20} height={20} src={cross} alt="cross" />
          </ButtonIconComponent>
        </div>
      )}

      <div className={style.content}>{children}</div>
    </div>
  );
};
