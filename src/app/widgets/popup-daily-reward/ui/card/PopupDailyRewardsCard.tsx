import { PolPickRewardDaily } from "../../../../types/rewards/reward-daily";
import { PolPickRewardType } from "../../../../types/rewards/reward-type";
import {
  CSSProperties,
  DetailedHTMLProps,
  HTMLAttributes,
  ReactNode,
} from "react";
import { mergeClassNames } from "../../../../libs/spinner/utils";
import { Reward } from "../../../../components/reward/Reward";
import { commonChest } from "../../../../layout/app-layout/AppImages";

import coin from "../../../../../assets/img/webp/coin.webp";
import energy from "../../../../../assets/img/webp/battery.webp";

import style from "./PopupDailyRewardsCard.module.scss";

type Props = DetailedHTMLProps<
  HTMLAttributes<HTMLDivElement>,
  HTMLDivElement
> & {
  readonly reward: PolPickRewardDaily;
  readonly animationDelay: number;
};

export const PopupDailyRewardsCard = ({
  reward: { day, imageUrl, isClaimed, rewards },
  animationDelay,
  className,
  ...props
}: Props) => {
  const images: Record<PolPickRewardType, ReactNode> = {
    coins: <img src={coin} className={style.coins} />,
    common: <img src={commonChest} className={style.chest} />,
    energy: <img src={energy} className={style.energy} />,
    legendary: <img src={commonChest} className={style.chest} />,
    meteor: <></>,
  };

  return (
    <div
      is-claimed={isClaimed.toString()}
      className={mergeClassNames(style.popupDailyRewardsCard, className)}
      style={
        {
          "--polpick-popup-daily-reward-card-animation-delay": `${animationDelay}ms`,
        } as CSSProperties
      }
      {...props}
    >
      <h3 className={style.title}>day {day}</h3>

      <div className={style.content}>
        {isClaimed ? (
          <>
            <h4 className={style.suTitle}>Collected</h4>

            <div className={style.imageContainer}>
              <img className={style.collectImage} src={imageUrl} />
            </div>
          </>
        ) : (
          <>
            <img height={69} className={style.image} src={imageUrl} />

            <div className={style.rewards}>
              {rewards.map((reward, index) => (
                <Reward
                  key={index}
                  value={reward.count}
                  image={images[reward.value]}
                />
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
};
