import { useEffect, useState } from "react";
import {
  LeaderBoardCurrencyPageResolve,
  LeaderBoardCurrencyResolve,
} from "./LeaderBoardCurrency.resolve";
import { LeaderboardTable } from "../../widgets/leaderboard-table/LeaderboardTable";
import { LeaderboardTableRow } from "../../widgets/leaderboard-table/ui/row/LeaderboardTableRow";
import { LeaderboardTableFooter } from "../../widgets/leaderboard-table/ui/footer/LeaderboardFooter";
import { useLeaderBoard } from "../../hooks/Leaderboard";
import { LeaderboardRewards } from "./ui/rewards/LeaderBoardRewards";

import meteor from "../../../assets/img/svg/meteor.svg";

import style from "./LeaderboardCurrency.module.scss";

export const LeaderboardCurrencyPage = () => {
  const { getRewards } = useLeaderBoard();

  const [currencyData, setCurrencyData] =
    useState<LeaderBoardCurrencyPageResolve>(null);

  useEffect(() => {
    LeaderBoardCurrencyResolve().then((response) => {
      setCurrencyData(response);
    });
  }, []);

  return (
    <div className={style.leaderboardCurrencyPage}>
      {currencyData === null ? (
        <span>Loading...</span>
      ) : (
        <LeaderboardTable
          className={style.table}
          tableFooter={
            <LeaderboardTableFooter
              className={style.leaderboardFooter}
              rank={currencyData.me.rank}
              useName={currencyData.me.name}
              farm={
                <div className={style.footerFarm}>
                  <span className={style.footerValue}>
                    {currencyData.me.score}
                  </span>

                  <img className={style.footerImage} width={50} src={meteor} />
                </div>
              }
            />
          }
        >
          {currencyData.top100.map(({ name, rank, score }) => (
            <LeaderboardTableRow
              key={rank}
              rank={rank}
              rowContent={
                <div className={style.rewards}>
                  <span className={style.rowContent}>{name}</span>

                  <LeaderboardRewards rewards={getRewards(rank)} />
                </div>
              }
              user={
                <div className={style.rowFarm}>
                  <span>{score}</span>

                  <img width={30} src={meteor} />
                </div>
              }
            />
          ))}
        </LeaderboardTable>
      )}
    </div>
  );
};
