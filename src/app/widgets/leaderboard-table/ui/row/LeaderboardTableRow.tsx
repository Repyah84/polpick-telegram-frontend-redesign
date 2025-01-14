import { memo, ReactNode } from "react";
import { BoxComponent } from "../../../../components/box/Box";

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
          <div className={style.position}>#{rank}</div>

          <div className={style.content}>{rowContent}</div>

          <div className={style.user}>{user}</div>
        </div>
      }
    />
  );
});
