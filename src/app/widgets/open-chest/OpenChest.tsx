import { CSSProperties, useState } from "react";

import { mergeClassNames } from "../../libs/spinner/utils";

import { ChestType } from "../../types/chest/chest-type";
import { SingleChestReward } from "../../types/chest/chest-rewards";
import { ChestRewardInfo } from "../../types/chest/chest-reward-info";

import style from "./OpenChest.module.scss";

// Single reward asset
import SmallEnergyImage from "../../../assets/img/webp/roulette/small-energy.webp";
import SmallRocketImage from "../../../assets/img/webp/coin.webp";
import SmallMeteorIcon from "../../../assets/img/svg/meteor.svg";
import SmallUsdtIcon from "../../../assets/img/webp/roulette/five-corner-usdt.webp";

// Chests backgrounds
import MeteorBackground from "../../../assets/img/svg/chest-backgrounds/meteor.svg";
import StarlightBackground from "../../../assets/img/svg/chest-backgrounds/starlight.svg";
import GalacticBackground from "../../../assets/img/svg/open-chests-backgrounds/galactic.svg";
import EternalBackground from "../../../assets/img/svg/open-chests-backgrounds/eternal.svg";

interface ChestParameters {
  chestBackground: string;
  title: string;
}

const chestParameters: Record<ChestType, ChestParameters> = {
  EternalChest: {
    chestBackground: EternalBackground,
    title: "Eternal Chest",
  },
  GalaxyChest: {
    chestBackground: GalacticBackground,
    title: "Galaxy Chest",
  },
  CommonChest: {
    chestBackground: MeteorBackground,
    title: "Meteor Chest",
  },
  LegendaryChest: {
    chestBackground: StarlightBackground,
    title: "Starlight Chest",
  },
};

const CHEST_REWARDS_IMAGES: Record<SingleChestReward, string> = {
  energy: SmallEnergyImage,
  meteor: SmallMeteorIcon,
  usdt: SmallUsdtIcon,
  coins: SmallRocketImage,
};

interface Props {
  readonly stateData: ChestRewardInfo;
}

export const OpenChest = ({ stateData }: Props) => {
  const { chestBackground, title } = chestParameters[stateData.chestType];
  const [isLoaded, setIsLoaded] = useState(false);

  const imageLoaded = () => {
    setIsLoaded(true);
  };

  return (
    <div>
      <h2 className={style.title}>
        You opened a <br /> {title}
      </h2>

      <div className={style.imageWrapper}>
        <img
          src={stateData?.openUrl}
          alt="chest"
          onLoad={imageLoaded}
          className={style.chest}
          is-loaded={isLoaded.toString()}
        />

        <div
          is-loaded={isLoaded.toString()}
          className={mergeClassNames(style.chestBgContainer)}
        >
          <img
            className={
              stateData.chestType === "GalaxyChest"
                ? style.imageGalaxyChest
                : style.imgDefault
            }
            src={chestBackground}
            alt="background"
          />
        </div>
      </div>

      <div className={style.rewardContainer}>
        <h3 className={style.subTitle}>your reward is</h3>

        <div className={style.rewardList}>
          {isLoaded &&
            stateData?.rewards?.map((reward, index) => (
              <div
                style={
                  {
                    "--polpik-chest-reward-animation-delay": `${index * 200}ms`,
                  } as CSSProperties
                }
                key={reward.type}
                className={style.reward}
              >
                <img
                  width={44}
                  height={44}
                  src={CHEST_REWARDS_IMAGES[reward.type]}
                  alt={reward.type}
                  className={style[reward.type]}
                />

                <span className={style.rewardTitle}>{reward.amount}</span>
              </div>
            ))}
        </div>
      </div>
    </div>
  );
};
