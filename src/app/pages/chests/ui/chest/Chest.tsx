import { FC } from "react";

import { mergeClassNames } from "../../../../libs/spinner/utils";

import styles from "./Chest.module.scss";

// Chests
import MeteorChest from "../../../../../assets/img/webp/chests/meteor.webp";
import StarlightChest from "../../../../../assets/img/webp/chests/starlight.webp";
import GalacticChest from "../../../../../assets/img/webp/chests/galactic.webp";
import EternalChest from "../../../../../assets/img/webp/chests/eternal.webp";
import SmallChest from "../../../../../assets/img/webp/chests/small-chest.webp";

// Chests borders
import MeteorBorder from "../../../../../assets/img/webp/chests/meteor-border.webp";
import StarlightAndGalacticBorder from "../../../../../assets/img/webp/chests/starlight-and-galactic-border.webp";
import EternalBorder from "../../../../../assets/img/webp/chests/eternal-border.webp";

import TelegramStar from "../../../../components/icons/telegram-star/TelegramStar";

interface ChestProps {
  type: "meteor" | "starlight" | "galactic" | "eternal";
  chestAmount: number;
  chestPrice: number;
}

interface ChestParameters {
  img: string;
  border: string;
  bottomCirclesClassName: string;
  pointsClassName: string;
  title: string;
}

const chestParameters: Record<ChestProps["type"], ChestParameters> = {
  eternal: {
    border: EternalBorder,
    img: EternalChest,
    bottomCirclesClassName: "bottomCirclesEternal",
    pointsClassName: "pointsEternal",
    title: "Eternal",
  },
  galactic: {
    border: StarlightAndGalacticBorder,
    img: GalacticChest,
    bottomCirclesClassName: "bottomCirclesGalactic",
    pointsClassName: "pointsGalactic",
    title: "Galactic",
  },
  meteor: {
    border: MeteorBorder,
    img: MeteorChest,
    bottomCirclesClassName: "bottomCirclesMeteor",
    pointsClassName: "pointsMeteor",
    title: "Meteor",
  },
  starlight: {
    border: StarlightAndGalacticBorder,
    img: StarlightChest,
    bottomCirclesClassName: "bottomCirclesStarlight",
    pointsClassName: "pointsStarlight",
    title: "Starlight",
  },
};

export const Chest: FC<ChestProps> = ({ chestAmount, chestPrice, type }) => {
  const { img, border, bottomCirclesClassName, pointsClassName, title } =
    chestParameters[type];

  return (
    <div className={mergeClassNames(styles.chest, styles[type])}>
      <div className={styles.chestContent}>
        <div className={styles.chestTitle}>{title}</div>

        <div className={styles.chestBorder}>
          <img src={border} alt={`${type}-border`} />
        </div>

        <div className={styles.chestImage}>
          <div
            className={mergeClassNames(
              styles.point,
              styles[pointsClassName],
              styles.t3,
              styles.l3
            )}
          >
            <div className={styles.pointContent} />
          </div>
          <div
            className={mergeClassNames(
              styles.point,
              styles[pointsClassName],
              styles.t3,
              styles.r3
            )}
          >
            <div className={styles.pointContent} />
          </div>
          <div
            className={mergeClassNames(
              styles.point,
              styles[pointsClassName],
              styles.b3,
              styles.l3
            )}
          >
            <div className={styles.pointContent} />
          </div>
          <div
            className={mergeClassNames(
              styles.point,
              styles[pointsClassName],
              styles.b3,
              styles.r3
            )}
          >
            <div className={styles.pointContent} />
          </div>

          <img src={img} alt={`${type}-border`} />
        </div>

        <div className={styles.chestAmountAndPrice}>
          <div className={styles.chestAmountWrapper}>
            <div className={styles.chestAmount}>{chestAmount}</div>

            <div className={styles.chestAmountImageWrapper}>
              <img src={SmallChest} alt="small-chest" />
            </div>
          </div>

          <div className={styles.chestPriceWrapper}>
            <TelegramStar />

            <div className={styles.chestPrice}>{chestPrice}k</div>
          </div>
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
