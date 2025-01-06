import { DetailedHTMLProps, HTMLAttributes } from "react";
import { mergeClassNames } from "../../../../libs/spinner/utils";

import style from "./Orion.module.scss";

interface Props
  extends DetailedHTMLProps<HTMLAttributes<HTMLDivElement>, HTMLDivElement> {
  readonly color: "orange" | "blue";
}

export const NavBarItemOrion = ({ color, className, ...props }: Props) => {
  return (
    <div
      has-color={color}
      {...props}
      className={mergeClassNames(style.navBarItemOrion, className)}
    >
      <div has-color={color} className={style.core}></div>
    </div>
  );
};
