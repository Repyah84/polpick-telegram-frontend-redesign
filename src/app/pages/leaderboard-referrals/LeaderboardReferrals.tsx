import { useEffect, useState } from "react";
import {
  LeaderBoardReferralsPaeResolve,
  LeaderBoardReferralsResolve,
} from "./LeaderBoardReferrals.resolve";
import { LeaderboardTable } from "../../widgets/leaderboard-table/LeaderboardTable";
import { LeaderboardTableFooter } from "../../widgets/leaderboard-table/ui/footer/LeaderboardFooter";
import { LeaderboardTableRow } from "../../widgets/leaderboard-table/ui/row/LeaderboardTableRow";

import robotHeader from "../../../assets/img/svg/robot-header.svg";

import style from "./LeaderboardReferrals.module.scss";
import { ImageWrapper } from "../../components/image-wrapper/ImageWrapper";

export const LeaderboardReferralsPage = () => {
  const [referralsData, setReferralsData] =
    useState<LeaderBoardReferralsPaeResolve>(null);

  useEffect(() => {
    LeaderBoardReferralsResolve().then((response) => {
      setReferralsData(response);
    });
  }, []);

  return (
    <div className={style.leaderboardReferralsPage}>
      {referralsData === null ? (
        <span>Loading...</span>
      ) : (
        <LeaderboardTable
          className={style.table}
          tableFooter={
            <LeaderboardTableFooter
              rank={referralsData.me.rank}
              useName={referralsData.me.name}
              farm={
                <div className={style.footerFarm}>
                  <span className={style.footerValue}>
                    {referralsData.me.score}
                  </span>

                  <img
                    className={style.footerImage}
                    width={70}
                    src={robotHeader}
                  />
                </div>
              }
            />
          }
        >
          {referralsData.top100.map(({ name, rank, score }) => (
            <LeaderboardTableRow
              key={rank}
              rank={rank}
              rowContent={<span className={style.rowContent}>{name}</span>}
              user={
                <div className={style.rowFarm}>
                  <span>{score}</span>

                  <ImageWrapper
                    width={30}
                    height={30}
                    top={-7}
                    right={-8}
                    bottom={0}
                    left={-10}
                  >
                    <img width={50} src={robotHeader} />
                  </ImageWrapper>
                </div>
              }
            />
          ))}
        </LeaderboardTable>
      )}
    </div>
  );
};
