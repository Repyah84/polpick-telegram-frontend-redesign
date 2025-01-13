import { VewTransition } from "../../widgets/view-transition/ViewTransition";
import { LeaderBoardHeader } from "./ui/header/LeaderBoardHeader";

import style from "./Leaderboard.module.scss";
import { LeaderboardNavBar } from "./ui/nav-bar/LeaderboardNavBar";
import { LeaderBoardHero } from "./ui/hero/Hero";

export const LeaderboardPage = () => {
  return (
    <div className={style.leaderboardPage}>
      <LeaderBoardHeader />

      <LeaderboardNavBar className={style.navbar} />

      <LeaderBoardHero className={style.hero} />

      <div className={style.content}>
        <VewTransition matchesLevel={3} />
      </div>
    </div>
  );
};
