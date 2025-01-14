import { DetailedHTMLProps, HTMLAttributes } from "react";
import { mergeClassNames } from "../../../../libs/spinner/utils";
import { OrionComponent } from "../../../../components/orion/Orion";
import { useLocation } from "react-router-dom";
import { PolPickPages } from "../../../../types/pages.enum";

import rings from "../../../../../assets/img/svg/rings.svg";
import coinGroup from "../../../../../assets/img/webp/coin-group.webp";
import robot from "../../../../../assets/img/svg/robot.svg";

import style from "./LeaderBoardHeader.module.scss";

type Props = DetailedHTMLProps<HTMLAttributes<HTMLDivElement>, HTMLDivElement>;

export const LeaderBoardHeader = ({ className, ...props }: Props) => {
  const { pathname } = useLocation();

  const leaderboardCurrency = pathname === `/${PolPickPages.LEADERBOARD}`;
  const leaderboardReferrals =
    pathname ===
    `/${PolPickPages.LEADERBOARD}/${PolPickPages.LEADERBOARD_REFERRALS}`;

  return (
    <div
      {...props}
      className={mergeClassNames(style.leaderBoardHeader, className)}
    >
      <img className={style.rings} width={235} src={rings} alt="Rings" />

      <OrionComponent
        is-visible={leaderboardCurrency.toString()}
        orionOpacity={1}
        className={style.orion}
        orionColor="orangeLight"
        orionType="sm"
      />

      <OrionComponent
        is-visible={leaderboardReferrals.toString()}
        orionOpacity={1}
        className={style.orion}
        orionColor="greenDark"
        orionType="sm"
      />

      <div
        className={style.imageContainer}
        is-visible={leaderboardCurrency.toString()}
      >
        <img width={109} height={94} src={coinGroup} alt="Coin group" />
      </div>

      <div
        className={style.imageContainer}
        is-visible={leaderboardReferrals.toString()}
      >
        <img width={109} height={94} src={robot} alt="Coin group" />
      </div>

      <h2 className={style.title}>leaderboard</h2>
    </div>
  );
};
