import { memo, ReactNode } from "react";
import { BoxComponent } from "../../../../components/box/Box";
import { LeaderboardPositionColor } from "../leaderboard-position-color/LeaderboardPositionColor";

import style from "./LeaderboardTableRow.module.scss";

type Props = {
  readonly rank: number;
  readonly rowContent: ReactNode;
  readonly user: ReactNode;
};

export const LeaderboardTableRow = memo(({ rowContent, user, rank }: Props) => {
  const boxColor =
    rank === 1
      ? "orangeDarkX"
      : rank === 2
      ? "white"
      : rank === 3
      ? "psychotic"
      : "darkBlueX";

  return (
    <BoxComponent
      className={style.leaderboardTableRow}
      boxColor={boxColor}
      boxContent={
        <div has-rink={rank.toString()} className={style.rowContent}>
          <LeaderboardPositionColor rank={rank} />

          {rowContent}

          {user}
        </div>
      }
    />
  );
});
