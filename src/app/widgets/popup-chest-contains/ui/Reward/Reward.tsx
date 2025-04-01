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
import { getShortNumberExpiation } from "../../../../utils/get-short-number-expiation";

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

export const Reward = ({ index, probability, rewards, rewardImage }: Props) => {
  const isSingleReward = rewards.length === 1 ? "" : styles.twoRewards;
  const className = rewardNumberInClasses[index];

  return (
    <div className={styles.reward}>
      <div className={styles[className]}>
        <div className={styles.chance}>chance {probability}%</div>

        <div>
          <img
            className={mergeClassNames(styles.rewardImg, isSingleReward)}
            src={rewardImage}
            alt={className}
          />

          {REWARDS_INDEXES_WITH_BG.includes(index) && (
            <img
              className={styles.rewardBg}
              src={index === 0 ? FirstItemRewardBg : SecondItemRewardBg}
              alt="reward-bg"
            />
          )}
        </div>

        <div className={mergeClassNames(styles.rewards, isSingleReward)}>
          {rewards.map((reward) => (
            <div
              key={reward.rewardType}
              className={mergeClassNames(styles.rewardItem, isSingleReward)}
            >
              <img
                className={styles[reward.rewardType]}
                src={rewardIcons[reward.rewardType]}
                alt={reward.rewardType}
              />

              <div className={styles.text}>
                {reward.rangeTo === reward.rangeFrom
                  ? getShortNumberExpiation(reward.rangeTo)
                  : `${getShortNumberExpiation(
                      reward.rangeFrom
                    )}-${getShortNumberExpiation(reward.rangeTo)}`}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
