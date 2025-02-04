import { useEffect, useState } from "react";
import { PolPickRewardDaily } from "../../types/rewards/reward-daily";
import { PopupDailyRewardsHeader } from "./ui/header/PopupDailyRewardsHeader";
import { PopupDailyRewardsCard } from "./ui/card/PopupDailyRewardsCard";
import { rewardsDailyClaim } from "../../api/rewards/daily/claim";

import style from "./PopupDailyReward.module.scss";

export interface PopupDailyRewardsData {
  readonly rewards: PolPickRewardDaily[];
}

type Props = {
  readonly data: unknown;
};

export const PopupDailyReward = ({ data }: Props) => {
  const [{ rewards }] = useState(data as PopupDailyRewardsData);

  useEffect(() => {
    void rewardsDailyClaim();
  }, []);

  return (
    <div className={style.popupDailyReward}>
      <PopupDailyRewardsHeader />

      <h2 className={style.title}>Daily Reward</h2>

      <div className={style.rewards}>
        {rewards.map((reward, index) => (
          <PopupDailyRewardsCard
            is-last={(
              rewards.length - 1 === index && rewards.length % 3 !== 0
            ).toString()}
            reward={reward}
            key={index}
            className={style.reward}
          />
        ))}
      </div>
    </div>
  );
};
