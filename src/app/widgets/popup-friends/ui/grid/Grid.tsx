import { PolPickReferralsProgram } from "../../../../types/referrals/program";
import { PopupFriendsData } from "../../PopupFriends";
import { GridBigCard } from "../grid-big-card/GridBigCard";
import { GridSmallCard } from "../grid-small-card/GridSmallCard";
import styles from "./Grid.module.scss";

export const Grid = ({ data }: { data: PopupFriendsData }) => {
  console.log(data);

  return (
    <div className={styles.container}>
      <div className={styles.col}>
        <div className={styles.row}>
          <GridBigCard
            reward={data.rewardInfo?.rewardAmount?.toString()}
            income={`${data.rewardInfo?.percentageOfIncome}%`}
            isPremium={false}
          />
          <GridBigCard
            reward={data.rewardInfo?.premiumRewardAmount?.toString()}
            income={`${data.rewardInfo?.premiumPercentageOfIncome}%`}
            isPremium={true}
          />
        </div>
        <div className={styles.row}>
          {data?.programInfo?.items?.map(
            (item: PolPickReferralsProgram, index) => {
              return (
                <GridSmallCard
                  key={index}
                  count={item.referralsCountRange}
                  coins={item.rewardAmount?.toString()}
                  coinsPremium={item.premiumRewardAmount?.toString()}
                />
              );
            }
          )}
        </div>
      </div>
    </div>
  );
};
