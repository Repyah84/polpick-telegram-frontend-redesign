import { FC } from "react";

import { mergeClassNames } from "../../../../libs/spinner/utils";

import { SingleChestReward } from "../../../../types/chest/chest-rewards";

import styles from "./Reward.module.scss";

// single reward
import SmallRocketImage from "../../../../../assets/img/webp/coin.webp";
import MediumMeteorIcon from "../../../../../assets/img/svg/meteor.svg";
import FiveCornerUSDTImage from "../../../../../assets/img/webp/roulette/five-corner-usdt.webp";
import SmallEnergyImage from "../../../../../assets/img/webp/roulette/small-energy.webp";

import FirstItemRewardBg from "../../../../../assets/img/svg/chest-rewards-background/first-item-bg.svg";
import SecondItemRewardBg from "../../../../../assets/img/svg/chest-rewards-background/second-item-bg.svg";

type RewardClass =
  | "firstReward"
  | "secondReward"
  | "thirdReward"
  | "forthReward";

const rewardNumberInClasses: Record<number, RewardClass> = {
  0: "firstReward",
  1: "secondReward",
  2: "thirdReward",
  3: "forthReward",
};

const rewardIcons: Record<SingleChestReward, string> = {
  coins: SmallRocketImage,
  energy: SmallEnergyImage,
  meteor: MediumMeteorIcon,
  usdt: FiveCornerUSDTImage,
};

interface Props {
  index: number;
  probability: number;
  rewards: {
    rangeTo: number;
    rangeFrom: number;
    rewardType: SingleChestReward;
  }[];
  rewardImage: string;
}

const REWARDS_INDEXES_WITH_BG = [0, 1];

export const Reward: FC<Props> = ({
  index,
  probability,
  rewards,
  rewardImage,
}) => {
  const rewardsTypes = rewards
    .map((reward) => reward.rewardType)
    .sort((r1, r2) => r1.localeCompare(r2));
  const rewardMixedType =
    rewardsTypes.length > 1 ? rewardsTypes.join("-") : rewardsTypes[0];
  const isSingleReward = rewards.length === 1;

  return (
    <div className={styles.reward}>
      <div
        className={mergeClassNames(
          styles[rewardNumberInClasses[index]],
          styles[rewardMixedType]
        )}
      >
        <div className={styles.chance}>chance {probability}%</div>

        <div className={styles.rewardImgWrapper}>
          <img
            className={mergeClassNames(
              styles.rewardImg,
              styles[rewardMixedType]
            )}
            src={rewardImage}
            alt="first-reward"
          />

          {REWARDS_INDEXES_WITH_BG.includes(index) && (
            <img
              className={styles.rewardBg}
              src={index === 0 ? FirstItemRewardBg : SecondItemRewardBg}
              alt="reward-bg"
            />
          )}
        </div>

        <div
          className={mergeClassNames(
            styles.rewards,
            !isSingleReward ? styles.twoRewards : ""
          )}
        >
          {rewards.map((reward) => (
            <div key={reward.rewardType} className={styles.rewardItem}>
              <img
                className={styles[reward.rewardType]}
                src={rewardIcons[reward.rewardType]}
                alt={reward.rewardType}
              />

              <div className={styles.text}>
                {reward.rangeTo === reward.rangeFrom
                  ? reward.rangeTo
                  : `${reward.rangeFrom}-${reward.rangeTo}`}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
