import { DetailedHTMLProps, ButtonHTMLAttributes, ReactNode } from "react";
import { mergeClassNames } from "../../../../libs/spinner/utils";
import { BoxComponent } from "../../../../components/box/Box";

import style from "./Button.module.scss";

type Props = DetailedHTMLProps<
  ButtonHTMLAttributes<HTMLButtonElement>,
  HTMLButtonElement
> & {
  readonly buttonColor: "accept" | "primary";
  readonly buttonType: "default" | "outline";
  readonly buttonContent: ReactNode;
};

export const Button = ({
  buttonColor,
  buttonContent,
  buttonType,
  className,
  ...props
}: Props) => {
  const borderColor =
    buttonType === "outline"
      ? "outline"
      : buttonColor === "primary"
      ? "orangeDark"
      : "outline";

  return (
    <button
      {...props}
      has-type={buttonType}
      has-color={buttonColor}
      className={mergeClassNames(style.button, className)}
    >
      <BoxComponent
        className={style.boxComponent}
        boxColor={borderColor}
        boxContent={<div className={style.buttonContent}>{buttonContent}</div>}
      />
    </button>
  );
};
