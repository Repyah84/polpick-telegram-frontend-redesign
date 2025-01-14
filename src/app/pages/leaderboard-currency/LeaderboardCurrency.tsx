import { useEffect, useState } from "react";
import {
  LeaderBoardCurrencyPageResolve,
  LeaderBoardCurrencyResolve,
} from "./LeaderBoardCurrency.resolve";

import { LeaderboardTable } from "../../widgets/leaderboard-table/LeaderboardTable";
import { LeaderboardTableRow } from "../../widgets/leaderboard-table/ui/row/LeaderboardTableRow";
import { LeaderBoardFooter } from "../../widgets/leaderboard-table/ui/footer/LeaderboardFooter";

import style from "./LeaderboardCurrency.module.scss";

const data = LeaderBoardCurrencyResolve();

export const LeaderboardCurrencyPage = () => {
  const [currencyData, setCurrencyData] =
    useState<LeaderBoardCurrencyPageResolve>(null);

  useEffect(() => {
    data.then((response) => {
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
            <LeaderBoardFooter
              rank={currencyData.me.rank}
              useName={currencyData.me.name}
              farm={<span>{currencyData.me.score}</span>}
            />
          }
        >
          {currencyData.top100.map(({ name, rank, score }) => (
            <LeaderboardTableRow
              key={rank}
              rank={rank}
              rowContent={<span>{name}</span>}
              user={<span>{score}</span>}
            />
          ))}
        </LeaderboardTable>
      )}
    </div>
  );
};
