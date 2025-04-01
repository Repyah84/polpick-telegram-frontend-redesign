import { FC } from "react";

import { Reward } from "./ui/Reward/Reward";

import { mergeClassNames } from "../../libs/spinner/utils";

import { ChestType } from "../../types/chest/chest-type";
import { ChestConfig } from "../../types/chest/chest-config";

import styles from "./PopupChestContains.module.scss";

import MeteorChestBackground from "../../../assets/img/svg/chest-backgrounds/meteor.svg";
import StarlightChestBackground from "../../../assets/img/svg/chest-backgrounds/starlight.svg";
import GalacticChestBackground from "../../../assets/img/svg/chest-backgrounds/galactic.svg";
import EternalChestBackground from "../../../assets/img/svg/chest-backgrounds/eternal.svg";

import GalaxyChestEllipse from "../../../assets/img/svg/popup-chests-ellipses/galaxy.svg";
import MeteorChestEllipse from "../../../assets/img/svg/popup-chests-ellipses/meteor.svg";
import StarlightChestEllipse from "../../../assets/img/svg/popup-chests-ellipses/starlight.svg";
import EternalChestEllipse from "../../../assets/img/svg/popup-chests-ellipses/eternal.svg";
import { HeaderColor } from "../../components/popup-wrapper/types/header-color";

const CHEST_OPTIONS: Record<
  ChestType,
  { background: string; title: string; ellipse: string }
> = {
  CommonChest: {
    background: MeteorChestBackground,
    title: "Meteor Chest",
    ellipse: MeteorChestEllipse,
  },
  LegendaryChest: {
    background: StarlightChestBackground,
    title: "Starlight Chest",
    ellipse: StarlightChestEllipse,
  },
  GalaxyChest: {
    background: GalacticChestBackground,
    title: "Galactic Chest",
    ellipse: GalaxyChestEllipse,
  },
  EternalChest: {
    background: EternalChestBackground,
    title: "Eternal Chest",
    ellipse: EternalChestEllipse,
  },
};

interface Props {
  data: unknown;
}

export interface PopupChestContains {
  readonly popupBg: HeaderColor;
  readonly chestType: ChestType;
  readonly chestData: ChestConfig;
}

export const PopupChestContains: FC<Props> = ({ data }) => {
  const { chestType, chestData } = data as PopupChestContains;
  const { background, title, ellipse } = CHEST_OPTIONS[chestType];

  return (
    <div className={styles.popupWrapper}>
      <div className={styles.chestImageWrapper}>
        <img
          src={background}
          alt="chest background"
          className={mergeClassNames(styles.chestBackground, styles[chestType])}
        />

        <img
          src={ellipse}
          alt="chest-ellipse"
          className={styles.chestEllipse}
        />

        <img
          src={chestData.imageUrl}
          alt="chest"
          className={styles.chestImage}
        />
      </div>

      <div className={styles.title}>{title}</div>

      <div className={styles.description}>
        Lorem ipsum dolor sit amet consectetur. Amet enim nullam vitae gravida
        dui aliquam. Quam quis sed quam magna gravida.
      </div>

      <div className={styles.rewardsList}>
        {chestData.sections.map((section, index) => (
          <Reward
            key={index}
            index={index}
            rewardImage={section.rewardUrl}
            probability={section.probability}
            rewards={section.rewards}
          />
        ))}
      </div>
    </div>
  );
};
