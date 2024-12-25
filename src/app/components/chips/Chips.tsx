import { ReactNode } from "react";
import style from "./Chips.module.scss";

interface Props {
  readonly title: string;
  readonly prefix?: ReactNode;
  readonly postfix?: ReactNode;
  readonly type?: "default" | "accept";
  readonly size?: "sm" | "md";
}

export const ChipsComponent = ({
  title,
  postfix,
  prefix,
  size = "sm",
  type = "default",
}: Props) => {
  return (
    <div has-size={size} is-type={type} className={style.chips}>
      <div>{prefix}</div>

      <span>{title}</span>

      <div>{postfix}</div>
    </div>
  );
};
