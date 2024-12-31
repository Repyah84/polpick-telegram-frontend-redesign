import { DetailedHTMLProps } from "react";

import style from "./Orion.module.scss";

interface Props
  extends DetailedHTMLProps<
    React.HTMLAttributes<HTMLDivElement>,
    HTMLDivElement
  > {
  readonly color: "orange" | "blue";
}

export const NavBarItemOrion = ({ color, className, ...props }: Props) => {
  return (
    <div
      has-color={color}
      {...props}
      className={`${style.navBarItemOrion} ${className}`}
    >
      <div has-color={color} className={style.core}></div>
    </div>
  );
};
