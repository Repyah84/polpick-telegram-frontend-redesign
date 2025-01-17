import { PolPickReferralsProgram } from "../../../../types/referrals/program";
import { PolPickReferralsPrograms } from "../../../../types/referrals/programs";
import { PolPikReferralsStepInfo } from "../../../../types/referrals/step";
import { GridBigCard } from "../grid-big-card/GridBigCard";
import { GridSmallCard } from "../grid-small-card/GridSmallCard";

import styles from "./Grid.module.scss";

interface Props {
  readonly rewardInfo: PolPikReferralsStepInfo;
  readonly programInfo: PolPickReferralsPrograms;
}

export const Grid = ({ programInfo, rewardInfo }: Props) => {
  return (
    <div className={styles.container}>
      <div className={styles.col}>
        <div className={styles.row}>
          <GridBigCard
            reward={rewardInfo.rewardAmount.toString()}
            income={`${rewardInfo.percentageOfIncome}%`}
            isPremium={false}
          />

          <GridBigCard
            reward={rewardInfo.premiumRewardAmount?.toString()}
            income={`${rewardInfo.premiumPercentageOfIncome}%`}
            isPremium={true}
          />
        </div>

        <div className={styles.row}>
          {programInfo.items?.map((item: PolPickReferralsProgram, index) => {
            return (
              <GridSmallCard
                key={index}
                count={item.referralsCountRange}
                coins={item.rewardAmount?.toString()}
                coinsPremium={item.premiumRewardAmount?.toString()}
              />
            );
          })}
        </div>
      </div>
    </div>
  );
};
