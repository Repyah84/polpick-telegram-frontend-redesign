import { ButtonHTMLAttributes } from "react";

import style from "./ButtonIcon.module.scss";

interface Props extends ButtonHTMLAttributes<HTMLButtonElement> {
  readonly btnType?: "default" | "limpid" | "inline";
  readonly btnSize?: "md" | "content";
}

export const ButtonIconComponent = ({
  btnSize = "md",
  btnType = "default",
  children,
  ...props
}: Props) => {
  return (
    <button
      {...props}
      is-size={btnSize}
      is-type={btnType}
      className={style.buttonIcon}
    >
      {children}
    </button>
  );
};
