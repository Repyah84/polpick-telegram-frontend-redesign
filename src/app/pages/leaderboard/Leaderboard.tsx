import { VewTransition } from "../../widgets/view-transition/ViewTransition";
import { LeaderBoardHeader } from "./ui/header/LeaderBoardHeader";
import { LeaderboardNavBar } from "./ui/nav-bar/LeaderboardNavBar";
import { LeaderBoardHero } from "./ui/hero/Hero";
import { LeaderboardTimer } from "./ui/timer/LeaderboardTimer";

import style from "./Leaderboard.module.scss";

export const LeaderboardPage = () => {
  return (
    <div className={style.leaderboardPage}>
      <div className={style.content}>
        <LeaderBoardHeader />

        <LeaderboardNavBar />

        <LeaderBoardHero />

        <LeaderboardTimer className={style.timer} time={518400000} />
      </div>

      <VewTransition className={style.outlet} matchesLevel={3} />
    </div>
  );
};
