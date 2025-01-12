import { NavLink } from "react-router-dom";
import { PolPickPages } from "../../types/pages.enum";
import { VewTransition } from "../../widgets/view-transition/ViewTransition";

import style from "./Leaderboard.module.scss";

export const LeaderboardPage = () => {
  return (
    <div className={style.leaderboardPage}>
      <h2>Leaderboard Page</h2>

      <div className={style.navItems}>
        <NavLink to={PolPickPages.LEADERBOARD}>LeaderBoard Meteor</NavLink>

        <NavLink
          to={`${PolPickPages.LEADERBOARD}/${PolPickPages.LEADERBOARD_REFERRALS}`}
        >
          LeaderBoard Referrals
        </NavLink>
      </div>

      <div className={style.content}>
        <VewTransition matchesLevel={3} />
      </div>
    </div>
  );
};
