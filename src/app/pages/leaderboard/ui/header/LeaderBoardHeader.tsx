import { DetailedHTMLProps, HTMLAttributes } from "react";
import { mergeClassNames } from "../../../../libs/spinner/utils";
import { OrionComponent } from "../../../../components/orion/Orion";

import rings from "../../../../../assets/img/svg/rings.svg";
import coinGroup from "../../../../../assets/img/webp/coin-group.webp";

import style from "./LeaderBoardHeader.module.scss";

type Props = DetailedHTMLProps<HTMLAttributes<HTMLDivElement>, HTMLDivElement>;

export const LeaderBoardHeader = ({ className, ...props }: Props) => {
  return (
    <div
      {...props}
      className={mergeClassNames(style.leaderBoardHeader, className)}
    >
      <img className={style.rings} width={235} src={rings} alt="Rings" />

      <OrionComponent
        orionOpacity={1}
        className={style.orion}
        orionColor="orangeLight"
        orionType="sm"
      />

      <div className={style.imageContainer}>
        <img
          className={style.coinGroup}
          width={109}
          height={94}
          src={coinGroup}
          alt="Coin group"
        />
      </div>

      <h2 className={style.title}>leaderboard</h2>
    </div>
  );
};
