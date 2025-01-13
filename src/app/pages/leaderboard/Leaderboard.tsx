import { VewTransition } from "../../widgets/view-transition/ViewTransition";
import { LeaderBoardHeader } from "./ui/header/LeaderBoardHeader";
import { LeaderboardNavBar } from "./ui/nav-bar/LeaderboardNavBar";
import { LeaderBoardHero } from "./ui/hero/Hero";
import { LeaderboardTimer } from "./ui/timer/LeaderboardTimer";

import style from "./Leaderboard.module.scss";

export const LeaderboardPage = () => {
  return (
    <div className={style.leaderboardPage}>
      <LeaderBoardHeader />

      <LeaderboardNavBar className={style.navbar} />

      <LeaderBoardHero className={style.hero} />

      <LeaderboardTimer className={style.timer} time={518400000} />

      <div className={style.content}>
        <VewTransition matchesLevel={3} />
      </div>
    </div>
  );
};
