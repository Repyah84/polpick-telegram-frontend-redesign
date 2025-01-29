import { useNavigate } from "react-router-dom";

import { mergeClassNames } from "../../../../libs/spinner/utils";

import { PolPickPages } from "../../../../types/pages.enum";
import { ChestType } from "../../../../types/chest/chest-type";

// Chests backgrounds
import StarlightBackground from "../../../../../assets/img/svg/chest-backgrounds/starlight.svg";
import GalacticBackground from "../../../../../assets/img/svg/chest-backgrounds/galactic.svg";
import EternalBackground from "../../../../../assets/img/svg/chest-backgrounds/eternal.svg";
import MeteorBackground from "../../../../../assets/img/svg/chest-backgrounds/meteor.svg";

// Chests borders
import MeteorBorder from "../../../../../assets/img/svg/chest-borders/meteor-border.svg";
import StarlightAndGalacticBorder from "../../../../../assets/img/svg/chest-borders/starlight-and-galactic.svg";
import EternalBorder from "../../../../../assets/img/svg/chest-borders/eternal.svg";

import TelegramStar from "../../../../../assets/img/svg/telegram-star.svg";

import styles from "./Chest.module.scss";

interface ChestProps {
  type: ChestType;
  amount: number;
  price: number;
  imageUrl: string;
}

interface ChestParameters {
  border: string;
  bottomCirclesClassName: string;
  pointsClassName: string;
  title: string;
  chestBackground: string;
}

const chestParameters: Record<ChestType, ChestParameters> = {
  EternalChest: {
    border: EternalBorder,
    bottomCirclesClassName: "bottomCirclesEternal",
    pointsClassName: "pointsEternal",
    title: "Eternal",
    chestBackground: EternalBackground,
  },
  GalaxyChest: {
    border: StarlightAndGalacticBorder,
    bottomCirclesClassName: "bottomCirclesGalactic",
    pointsClassName: "pointsGalactic",
    title: "Galactic",
    chestBackground: GalacticBackground,
  },
  CommonChest: {
    border: MeteorBorder,
    bottomCirclesClassName: "bottomCirclesMeteor",
    pointsClassName: "pointsMeteor",
    title: "Meteor",
    chestBackground: MeteorBackground,
  },
  LegendaryChest: {
    border: StarlightAndGalacticBorder,
    bottomCirclesClassName: "bottomCirclesStarlight",
    pointsClassName: "pointsStarlight",
    title: "Starlight",
    chestBackground: StarlightBackground,
  },
};

type Props = ChestProps;

export const Chest = ({ amount, price, type, imageUrl }: Props) => {
  const { border, bottomCirclesClassName, pointsClassName, title } =
    chestParameters[type];
  const navigate = useNavigate();

  return (
    <div
      className={mergeClassNames(styles.chest, styles[type])}
      onClick={() => navigate(`/${PolPickPages.CHEST}/${type}`)}
    >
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

        <div className={mergeClassNames(styles.chestImage, styles[type])}>
          <img src={imageUrl} alt={`${type}-border`} />
        </div>

        <div className={styles.chestAmountWrapper}>
          <div className={styles.chestAmount}>{amount}</div>

          <div className={styles.chestAmountImageWrapper}>
            <img src={imageUrl} alt="small-chest" />
          </div>
        </div>

        <div className={styles.chestPriceWrapper}>
          <img src={TelegramStar} alt="telegram-star" />

          <div className={styles.chestPrice}>{price}</div>
        </div>

        <div className={mergeClassNames(styles.chestBackground, styles[type])}>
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
