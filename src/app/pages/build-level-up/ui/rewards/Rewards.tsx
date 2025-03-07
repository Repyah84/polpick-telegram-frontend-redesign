import { CSSProperties, DetailedHTMLProps, HTMLAttributes } from "react";
import { mergeClassNames } from "../../../../libs/spinner/utils";
import { commonChest } from "../../../../layout/app-layout/AppImages";
import { PolPickRewardType } from "../../../../types/rewards/reward-type";
import { Reward } from "../../../../components/reward/Reward";
import { LevelReward } from "../../../../types/astronaut/astronaut";

import coin from "../../../../../assets/img/webp/coin.webp";
import energy from "../../../../../assets/img/webp/battery.webp";
import meteor from "../../../../../assets/img/svg/meteor.svg";

import style from "./Rewards.module.scss";

type Props = DetailedHTMLProps<
  HTMLAttributes<HTMLDivElement>,
  HTMLDivElement
> & {
  readonly rewards: LevelReward[];
};

export const BuildLevelUpRewards = ({
  rewards,
  className,
  ...props
}: Props) => {
  const images: Record<PolPickRewardType, string> = {
    coins: coin,
    common: commonChest,
    legendary: commonChest,
    energy: energy,
    meteor: meteor,
  };

  return (
    <div
      className={mergeClassNames(style.buildLevelUpRewards, className)}
      {...props}
    >
      {rewards.map((reward, index) => (
        <RewardAnimation
          key={index}
          count={reward.count}
          image={images[reward.value]}
          type={reward.value}
          index={index}
        />
      ))}
    </div>
  );
};

const RewardAnimation = ({
  count,
  image,
  index,
  type,
}: {
  image: string;
  index: number;
  count: number;
  type: PolPickRewardType;
}) => {
  const delay = (index + 1) * 200;

  return (
    <Reward
      style={
        {
          "--polpick-reward-animation-delay": `${delay}ms`,
        } as CSSProperties
      }
      value={type === "meteor" ? `${count}/HR` : count}
      image={<img className={style.image} width={44} height={44} src={image} />}
      className={style.reward}
    />
  );
};
