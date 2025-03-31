import { memo } from "react";
import { ImageWrapper } from "../../../../components/image-wrapper/ImageWrapper";
import { PolPickLeaderBoard } from "../../../../types/leader-boards/reward";
import { RewardWidget } from "../../../../widgets/reward/Reward";
import { getShortNumberExpiation } from "../../../../utils/get-short-number-expiation";
import { PolPickLeaderBoardRewardsType } from "../../../../types/leader-boards/rewards-type";

import chest from "../../../../../assets/img/svg/chest.svg";
import chestLeg from "../../../../../assets/img/svg/chest-leg.svg";
import coin from "../../../../../assets/img/svg/coin.svg";

import style from "./LeaderBoardRewards.module.scss";

export const LeaderboardRewards = memo(
  ({ rewards }: { readonly rewards: PolPickLeaderBoard[] | null }) => {
    const imageWrapperChestProps = {
      width: 21,
      height: 21,
      top: -5,
      left: -5,
      right: -5,
      bottom: -5,
    };

    const rewardAmount = (value: number, type: PolPickLeaderBoardRewardsType) =>
      value >= 10000
        ? getShortNumberExpiation(value)
        : type !== "coins"
        ? `X${value}`
        : `${value}`;

    return (
      rewards && (
        <div className={style.leaderBoardRewards}>
          {rewards.map(({ amount, type }, index) => (
            <RewardWidget
              key={index}
              amount={<span>{rewardAmount(amount, type)}</span>}
              type={type}
              legendaryChest={
                <ImageWrapper {...imageWrapperChestProps}>
                  <img src={chestLeg} />
                </ImageWrapper>
              }
              commonChest={
                <ImageWrapper {...imageWrapperChestProps}>
                  <img src={chest} />
                </ImageWrapper>
              }
              coins={<img width={14} src={coin} />}
            />
          ))}
        </div>
      )
    );
  }
);
