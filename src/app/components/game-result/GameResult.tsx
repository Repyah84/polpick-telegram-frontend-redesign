import triangleUpSvg from "../../../assets/img/svg/triangle-up.svg";
import triangleDownSvg from "../../../assets/img/svg/triangle-down.svg";

import style from "./GameResult.module.scss";
import { ReactNode } from "react";

interface Props {
  readonly is: boolean;
  readonly children?: ReactNode;
}

export const GameResultComponent = ({ is, children }: Props) => {
  return (
    <div className={style.gameResult}>
      {children}

      <img
        width={10}
        height={6}
        src={is ? triangleUpSvg : triangleDownSvg}
        alt="triangle"
      />
    </div>
  );
};
