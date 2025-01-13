import { VewTransition } from "../../widgets/view-transition/ViewTransition";
import { LeaderBoardHeader } from "./ui/header/LeaderBoardHeader";

import style from "./Leaderboard.module.scss";
import { LeaderboardNavBar } from "./ui/nav-bar/LeaderboardNavBar";

export const LeaderboardPage = () => {
  return (
    <div className={style.leaderboardPage}>
      <LeaderBoardHeader />

      <LeaderboardNavBar className={style.navbar} />

      <div className={style.content}>
        <VewTransition matchesLevel={3} />
      </div>
    </div>
  );
};
