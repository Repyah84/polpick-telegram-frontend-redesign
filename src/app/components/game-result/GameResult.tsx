import { DetailedHTMLProps, HTMLAttributes } from "react";
import { mergeClassNames } from "../../libs/spinner/utils";

import triangleUpSvg from "../../../assets/img/svg/triangle-up.svg";
import triangleDownSvg from "../../../assets/img/svg/triangle-down.svg";

import style from "./GameResult.module.scss";

interface Props
  extends DetailedHTMLProps<HTMLAttributes<HTMLDivElement>, HTMLDivElement> {
  readonly isUp: boolean;
}

export const GameResultComponent = ({
  isUp,
  children,
  className,
  ...props
}: Props) => {
  return (
    <div className={mergeClassNames(style.gameResult, className)} {...props}>
      {children}

      <img
        className={style.icon}
        src={isUp ? triangleUpSvg : triangleDownSvg}
        alt="triangle"
      />
    </div>
  );
};
