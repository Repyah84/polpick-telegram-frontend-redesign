import { FC } from "react";

import { mergeClassNames } from "../../../../libs/spinner/utils";

import { ChestType } from "../../../../types/chest/chest-type";

import styles from "./Chest.module.scss";

// Chests
import MeteorChest from "../../../../../assets/img/webp/chests/meteor.webp";
import StarlightChest from "../../../../../assets/img/webp/chests/starlight.webp";
import GalacticChest from "../../../../../assets/img/webp/chests/galactic.webp";
import EternalChest from "../../../../../assets/img/webp/chests/eternal.webp";
import SmallChest from "../../../../../assets/img/webp/chests/small-chest.webp";

// Chests backgrounds
import StarlightBackground from "../../../../../assets/img/svg/chest-backgrounds/starlight.svg";
import GalacticBackground from "../../../../../assets/img/svg/chest-backgrounds/galactic.svg";
import EternalBackground from "../../../../../assets/img/svg/chest-backgrounds/eternal.svg";

// Chests borders
import MeteorBorder from "../../../../../assets/img/svg/chest-borders/meteor-border.svg";
import StarlightAndGalacticBorder from "../../../../../assets/img/svg/chest-borders/starlight-and-galactic.svg";
import EternalBorder from "../../../../../assets/img/svg/chest-borders/eternal.svg";

import TelegramStar from "../../../../../assets/img/svg/telegram-star.svg";

interface ChestProps {
  type: ChestType;
  chestAmount: number;
  chestPrice: number;
}

interface ChestParameters {
  img: string;
  border: string;
  bottomCirclesClassName: string;
  pointsClassName: string;
  title: string;
  chestBackground: string;
}

const chestParameters: Record<ChestType, ChestParameters> = {
  EternalChest: {
    border: EternalBorder,
    img: EternalChest,
    bottomCirclesClassName: "bottomCirclesEternal",
    pointsClassName: "pointsEternal",
    title: "Eternal",
    chestBackground: EternalBackground,
  },
  GalaxyChest: {
    border: StarlightAndGalacticBorder,
    img: GalacticChest,
    bottomCirclesClassName: "bottomCirclesGalactic",
    pointsClassName: "pointsGalactic",
    title: "Galactic",
    chestBackground: GalacticBackground,
  },
  CommonChest: {
    border: MeteorBorder,
    img: MeteorChest,
    bottomCirclesClassName: "bottomCirclesMeteor",
    pointsClassName: "pointsMeteor",
    title: "Meteor",
    chestBackground: StarlightBackground,
  },
  LegendaryChest: {
    border: StarlightAndGalacticBorder,
    img: StarlightChest,
    bottomCirclesClassName: "bottomCirclesStarlight",
    pointsClassName: "pointsStarlight",
    title: "Starlight",
    chestBackground: StarlightBackground,
  },
};

export const Chest: FC<ChestProps> = ({
  chestAmount = 0,
  chestPrice = 0,
  type,
}) => {
  const { img, border, bottomCirclesClassName, pointsClassName, title } =
    chestParameters[type];

  return (
    <div className={mergeClassNames(styles.chest, styles[type])}>
      <div className={styles.chestContent}>
        <div className={styles.chestTitle}>{title}</div>

        <div
          className={mergeClassNames(
            styles.point,
            styles[pointsClassName],
            styles.t20,
            styles.l9
          )}
        >
          <div className={styles.pointContent} />
        </div>
        <div
          className={mergeClassNames(
            styles.point,
            styles[pointsClassName],
            styles.t20,
            styles.r9
          )}
        >
          <div className={styles.pointContent} />
        </div>
        <div
          className={mergeClassNames(
            styles.point,
            styles[pointsClassName],
            styles.b20,
            styles.l9
          )}
        >
          <div className={styles.pointContent} />
        </div>
        <div
          className={mergeClassNames(
            styles.point,
            styles[pointsClassName],
            styles.b20,
            styles.r9
          )}
        >
          <div className={styles.pointContent} />
        </div>

        <div className={styles.chestBorder}>
          <img src={border} alt={`${type}-border`} />
        </div>

        <div className={styles.chestImage}>
          <img src={img} alt={`${type}-border`} />
        </div>

        <div className={styles.chestAmountWrapper}>
          <div className={styles.chestAmount}>{chestAmount}</div>

          <div className={styles.chestAmountImageWrapper}>
            <img src={SmallChest} alt="small-chest" />
          </div>
        </div>

        <div className={styles.chestPriceWrapper}>
          <img src={TelegramStar} alt="telegram-star" />

          <div className={styles.chestPrice}>{chestPrice}k</div>
        </div>

        <div className={styles.chestBackground}>
          <img
            src={chestParameters[type].chestBackground}
            alt="chest-background"
          />
        </div>

        <div
          className={mergeClassNames(
            styles.chestBottomCircles,
            styles[bottomCirclesClassName]
          )}
        >
          <div className={styles.chestBottomRectCircle} />
          <div className={styles.chestBottomCircle} />
          <div className={styles.chestBottomCircle} />
          <div className={styles.chestBottomCircle} />
          <div className={styles.chestBottomCircle} />
          <div className={styles.chestBottomCircle} />
          <div className={styles.chestBottomCircle} />
          <div className={styles.chestBottomCircle} />
          <div className={styles.chestBottomCircle} />
          <div className={styles.chestBottomCircle} />
          <div className={styles.chestBottomRectCircle} />
        </div>
      </div>
    </div>
  );
};
