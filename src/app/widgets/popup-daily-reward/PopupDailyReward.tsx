import { useEffect, useRef, useState } from "react";
import { PolPickRewardDaily } from "../../types/rewards/reward-daily";
import { PopupDailyRewardsHeader } from "./ui/header/PopupDailyRewardsHeader";
import { PopupDailyRewardsCard } from "./ui/card/PopupDailyRewardsCard";
import { CurrentReward } from "./ui/reward/Reward";

import style from "./PopupDailyReward.module.scss";

export interface PopupDailyRewardsData {
  readonly rewards: PolPickRewardDaily[];
}

type Props = {
  readonly data: unknown;
};

export const PopupDailyReward = ({ data }: Props) => {
  const closeCurrentRewardTimer = useRef<ReturnType<typeof setTimeout> | null>(
    null
  );

  const [{ rewards }] = useState(data as PopupDailyRewardsData);

  const claimedRewards = rewards.filter(({ isClaimed }) => isClaimed);

  const [isShowCurrentReward, setIsShowCurrentReward] = useState(false);

  const [currentReward] = useState(
    claimedRewards.length === 0
      ? rewards[0]
      : claimedRewards[claimedRewards.length - 1]
  );

  const closeCurrentReward = () => {
    setIsShowCurrentReward(false);
  };

  useEffect(() => {
    const currentRewardDelay = rewards.length * 100;

    const timer = setTimeout(() => {
      setIsShowCurrentReward(true);

      closeCurrentRewardTimer.current = setTimeout(
        closeCurrentReward,
        currentRewardDelay + 4000
      );
    }, currentRewardDelay);

    return () => {
      clearTimeout(timer);

      if (closeCurrentRewardTimer.current === null) {
        return;
      }

      clearTimeout(closeCurrentRewardTimer.current);

      closeCurrentRewardTimer.current = null;
    };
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
            animationDelay={(index + 1) * 100}
            className={style.reward}
          />
        ))}
      </div>

      <CurrentReward
        isShow={isShowCurrentReward}
        reward={currentReward}
        className={style.currentReward}
      />
    </div>
  );
};
