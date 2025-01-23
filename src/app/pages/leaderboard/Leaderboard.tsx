import { VewTransition } from "../../widgets/view-transition/ViewTransition";
import { LeaderBoardHeader } from "./ui/header/LeaderBoardHeader";
import { ToggleNavBar } from "../../widgets/toggle-bar/ToggleBar";
import { LeaderBoardHero } from "./ui/hero/Hero";
import { LeaderboardTimer } from "./ui/timer/LeaderboardTimer";
import { useEffect, useMemo, useState } from "react";
import {
  LeaderboardPageResolve,
  LeaderboardResolve,
} from "./leaderboard.resolve";
import { useLeaderBoard } from "../../hooks/leaderboard";
import { PolpickLinkToggle } from "../../types/link-toggle";
import { PolPickPages } from "../../types/pages.enum";

import meteorIcon from "../../../assets/img/svg/meteor.svg";

import style from "./Leaderboard.module.scss";

export const LeaderboardPage = () => {
  const navItems: PolpickLinkToggle[] = [
    {
      link: PolPickPages.LEADERBOARD,
      title: "earned",
      icon: <img width={24} src={meteorIcon} />,
    },
    {
      link: `${PolPickPages.LEADERBOARD}/${PolPickPages.LEADERBOARD_REFERRALS}`,
      title: "Referrals invites",
    },
  ];

  const { maxWinRewards, setLeaderboard } = useLeaderBoard();

  const [[updateTime], setLeaderboardData] = useState<LeaderboardPageResolve>([
    null,
    null,
  ]);

  const time = useMemo(() => {
    if (updateTime === null) {
      return 0;
    }

    return new Date(updateTime.endAt).getTime() - Date.now();
  }, [updateTime]);

  useEffect(() => {
    LeaderboardResolve().then((response) => {
      const [updateTime, configuration] = response;

      setLeaderboardData([updateTime, configuration]);

      if (configuration === null) {
        return;
      }

      setLeaderboard(configuration.leaderboard);
    });
  }, []);

  return (
    <div className={style.leaderboardPage}>
      <div className={style.content}>
        <LeaderBoardHeader className={style.header} />

        <ToggleNavBar navItems={navItems} />

        <LeaderBoardHero maxWinPrise={maxWinRewards} />

        <LeaderboardTimer className={style.timer} time={time} />
      </div>

      <VewTransition className={style.outlet} matchesLevel={3} />
    </div>
  );
};
