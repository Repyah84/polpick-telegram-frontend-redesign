import { DetailedHTMLProps, ButtonHTMLAttributes, CSSProperties } from "react";
import { mergeClassNames } from "../../libs/spinner/utils";
import { BoxComponent } from "../box/Box";

import style from "./ButtonCommon.module.scss";

type Props = DetailedHTMLProps<
  ButtonHTMLAttributes<HTMLButtonElement>,
  HTMLButtonElement
> & {
  readonly buttonColor: "primary" | "secondary" | "accept";
  readonly buttonSize?: "sm" | "md";
  readonly buttonBorderRadius?: string;
};

export const ButtonCommon = ({
  buttonColor,
  children,
  className,
  buttonSize = "sm",
  buttonBorderRadius = "12px",
  ...props
}: Props) => {
  const buttonColorType =
    buttonColor === "primary" || buttonColor === "accept"
      ? "blueWhiteX"
      : "blueWhite";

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
        boxColor={buttonColorType}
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
