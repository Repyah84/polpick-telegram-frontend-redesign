import { DetailedHTMLProps, ButtonHTMLAttributes, CSSProperties } from "react";
import { mergeClassNames } from "../../libs/spinner/utils";
import { BoxComponent, BoxComponentColor } from "../box/Box";

import style from "./ButtonCommon.module.scss";

type ButtonCommonColor =
  | "primary"
  | "secondary"
  | "accept"
  | "pending"
  | "disabled"
  | "active";

type Props = DetailedHTMLProps<
  ButtonHTMLAttributes<HTMLButtonElement>,
  HTMLButtonElement
> & {
  readonly buttonColor: ButtonCommonColor;
  readonly buttonSize?: "sm" | "md";
  readonly buttonBorderRadius?: string;
};

const BOX_COLOR: { [key in ButtonCommonColor]: BoxComponentColor } = {
  primary: "blueWhiteX",
  accept: "blueWhiteX",
  secondary: "blueWhite",
  pending: "white",
  disabled: "greyDark",
  active: "greyLight",
};

export const ButtonCommon = ({
  buttonColor,
  children,
  className,
  buttonSize = "sm",
  buttonBorderRadius = "12px",
  ...props
}: Props) => {
  return (
    <button
      style={
        {
          "--polpick-button-common-radius": buttonBorderRadius,
        } as CSSProperties
      }
      className={mergeClassNames(className, style.buttonCommon)}
      {...props}
    >
      <BoxComponent
        className={style.boxComponent}
        boxColor={BOX_COLOR[buttonColor]}
        boxContent={
          <div
            has-size={buttonSize}
            has-color={buttonColor}
            className={style.buttonContent}
          >
            {children}
          </div>
        }
      />
    </button>
  );
};
