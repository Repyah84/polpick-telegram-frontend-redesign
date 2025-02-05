import { PolPickRewardDaily } from "../../../../types/rewards/reward-daily";
import { PolPickRewardType } from "../../../../types/rewards/reward-type";
import { DetailedHTMLProps, HTMLAttributes, ReactNode } from "react";
import { mergeClassNames } from "../../../../libs/spinner/utils";
import { PopupDailyReward } from "../reward/PopupDailyReward";
import { commonChest } from "../../../../layout/app-layout/AppImages";

import coin from "../../../../../assets/img/webp/coin.webp";
import energy from "../../../../../assets/img/webp/battery.webp";

import style from "./PopupDailyRewardsCard.module.scss";

type Props = DetailedHTMLProps<
  HTMLAttributes<HTMLDivElement>,
  HTMLDivElement
> & {
  readonly reward: PolPickRewardDaily;
};

export const PopupDailyRewardsCard = ({
  reward: { day, imageUrl, isClaimed, rewards },
  className,
  ...props
}: Props) => {
  const images: {
    [key in PolPickRewardType]: ReactNode;
  } = {
    coins: <img src={coin} className={style.coins} />,
    common: <img src={commonChest} className={style.chest} />,
    energy: <img src={energy} className={style.energy} />,
    legendary: <img src={commonChest} className={style.chest} />,
  };

  return (
    <div
      is-claimed={isClaimed.toString()}
      className={mergeClassNames(style.popupDailyRewardsCard, className)}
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
                <PopupDailyReward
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
