import { VewTransition } from "../../widgets/view-transition/ViewTransition";
import { LeaderBoardHeader } from "./ui/header/LeaderBoardHeader";
import { LeaderboardNavBar } from "./ui/nav-bar/LeaderboardNavBar";
import { LeaderBoardHero } from "./ui/hero/Hero";
import { LeaderboardTimer } from "./ui/timer/LeaderboardTimer";
import { useEffect, useMemo, useState } from "react";
import {
  LeaderboardPageResolve,
  LeaderboardResolve,
} from "./leaderboard.resolve";
import { useLeaderBoard } from "../../hooks/leaderboard";

import style from "./Leaderboard.module.scss";

export const LeaderboardPage = () => {
  const { maxWinRewards, setLeaderboard } = useLeaderBoard();

  const [[updateTime], setLeaderboardData] = useState<LeaderboardPageResolve>([
    null,
    null,
  ]);

  useEffect(() => {
    LeaderboardResolve().then((response) => {
      console.log("LeaderboardResolve", response);

      const [updateTime, configuration] = response;

      setLeaderboardData([updateTime, configuration]);

      if (configuration === null) {
        return;
      }

      setLeaderboard(configuration.leaderboard);
    });
  }, []);

  const time = useMemo(() => {
    if (updateTime === null) {
      return 0;
    }

    return new Date(updateTime.endAt).getTime() - Date.now();
  }, [updateTime]);

  return (
    <div className={style.leaderboardPage}>
      <div className={style.content}>
        <LeaderBoardHeader className={style.header} />

        <LeaderboardNavBar />

        <LeaderBoardHero maxWinPrise={maxWinRewards} />

        <LeaderboardTimer className={style.timer} time={time} />
      </div>

      <VewTransition className={style.outlet} matchesLevel={3} />
    </div>
  );
};
