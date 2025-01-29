import { FC } from "react";

import { mergeClassNames } from "../../../../libs/spinner/utils";

import { SingleChestReward } from "../../../../types/chest/chest-rewards";

import styles from "./RouletteCard.module.scss";

import SmallEnergyImage from "../../../../../assets/img/webp/roulette/small-energy.webp";
import SmallRocketImage from "../../../../../assets/img/webp/coin.webp";

// Icons
import SmallUsdtIcon from "../../../../../assets/img/webp/roulette/five-corner-usdt.webp";
import SmallMeteorIcon from "../../../../../assets/img/svg/meteor.svg";

const CHEST_REWARDS_IMAGES: Record<SingleChestReward, string> = {
  energy: SmallEnergyImage,
  meteor: SmallMeteorIcon,
  usdt: SmallUsdtIcon,
  coins: SmallRocketImage,
};

interface Props {
  rewards: {
    type: SingleChestReward;
    amount: number;
  }[];
  background: "blue" | "orange";
  imageUrl: string;
}

export const RouletteCard: FC<Props> = ({ rewards, background, imageUrl }) => {
  return (
    <div
      className={mergeClassNames(
        styles.cardWrapper,
        background === "blue" ? styles.coinEnergy : ""
      )}
    >
      <div className={styles.cardImageWrapper}>
        <img src={imageUrl} alt="reward" />
      </div>

      <div className={styles.cardRewards}>
        {rewards?.map((reward) => (
          <div key={reward.type} className={styles.reward}>
            <img
              className={mergeClassNames(styles.rewardImg, styles[reward.type])}
              src={CHEST_REWARDS_IMAGES[reward.type]}
              alt={reward.type}
            />
            <span className={styles.rewardAmount}>
              {reward.amount} {reward.type === "usdt" ? "usdt" : ""}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};
