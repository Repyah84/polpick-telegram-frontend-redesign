import { DetailedHTMLProps, HTMLAttributes, ReactNode } from "react";
import { PolPickRewardDaily } from "../../../../types/rewards/reward-daily";
import { mergeClassNames } from "../../../../libs/spinner/utils";
import { commonChest } from "../../../../layout/app-layout/AppImages";
import { Reward } from "../../../../components/reward/Reward";
import { PolPickRewardType } from "../../../../types/rewards/reward-type";
import { OrionComponent } from "../../../../components/orion/Orion";
import { useMount } from "../../../../hooks/mount";

import coin from "../../../../../assets/img/webp/coin.webp";
import energy from "../../../../../assets/img/webp/battery.webp";

import style from "./Reward.module.scss";

type Props = DetailedHTMLProps<
  HTMLAttributes<HTMLDivElement>,
  HTMLDivElement
> & {
  readonly reward: PolPickRewardDaily;
  readonly isShow: boolean;
};

export const CurrentReward = ({
  isShow,
  reward,
  className,
  ...props
}: Props) => {
  const { state, animationEnd } = useMount(isShow);

  const images: Record<PolPickRewardType, ReactNode> = {
    coins: <img src={coin} className={style.coins} />,
    common: <img src={commonChest} className={style.chest} />,
    energy: <img src={energy} className={style.energy} />,
    legendary: <img src={commonChest} className={style.chest} />,
    meteor: <></>,
  };

  return (
    state && (
      <div
        className={mergeClassNames(style.currentRewardContainer, className)}
        {...props}
      >
        <div
          onAnimationEnd={animationEnd}
          is-show={isShow.toString()}
          className={style.bg}
        />

        <div is-show={isShow.toString()} className={style.currentReward}>
          <div className={style.imageContainer}>
            <img className={style.image} src={reward.imageUrl} />
          </div>

          <div className={style.orionContainer}>
            <OrionComponent
              className={style.orion}
              orionColor="blue"
              orionType="lg"
              orionOpacity={1}
            />
          </div>

          <div className={style.rewards}>
            {reward.rewards.map((reward, index) => (
              <Reward
                key={index}
                className={style.rewardItem}
                value={reward.count}
                image={images[reward.value]}
              />
            ))}
          </div>
        </div>
      </div>
    )
  );
};
