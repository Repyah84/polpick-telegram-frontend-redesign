import { HeaderColor } from "../../components/popup-wrapper/types/header-color";
import { Reward } from "./ui/Reward/Reward";
import { mergeClassNames } from "../../libs/spinner/utils";
import { ChestType } from "../../types/chest/chest-type";
import { ChestConfig } from "../../types/chest/chest-config";

import MeteorChestBackground from "../../../assets/img/svg/chest-backgrounds/meteor.svg";
import StarlightChestBackground from "../../../assets/img/svg/chest-backgrounds/starlight.svg";
import GalacticChestBackground from "../../../assets/img/svg/chest-backgrounds/galactic.svg";
import EternalChestBackground from "../../../assets/img/svg/chest-backgrounds/eternal.svg";

import GalaxyChestEllipse from "../../../assets/img/svg/popup-chests-ellipses/galaxy.svg";
import MeteorChestEllipse from "../../../assets/img/svg/popup-chests-ellipses/meteor.svg";
import StarlightChestEllipse from "../../../assets/img/svg/popup-chests-ellipses/starlight.svg";
import EternalChestEllipse from "../../../assets/img/svg/popup-chests-ellipses/eternal.svg";

import styles from "./PopupChestContains.module.scss";

const CHEST_OPTIONS: Record<
  ChestType,
  { background: string; title: string; ellipse: string; description: string }
> = {
  CommonChest: {
    background: MeteorChestBackground,
    title: "Meteor Chest",
    ellipse: MeteorChestEllipse,
    description: "Meteor drops don’t wait. Crack it and claim the heat.",
  },
  LegendaryChest: {
    background: StarlightChestBackground,
    title: "Starlight Chest",
    ellipse: StarlightChestEllipse,
    description:
      "Even a small chest can hold mighty starlight. Ready to discover yours?",
  },
  GalaxyChest: {
    background: GalacticChestBackground,
    title: "Galactic Chest",
    ellipse: GalaxyChestEllipse,
    description:
      "Galactic treasures sealed in stardust... what will the cosmos deliver?",
  },
  EternalChest: {
    background: EternalChestBackground,
    title: "Eternal Chest",
    ellipse: EternalChestEllipse,
    description:
      "Created for legendary explorers. Rewards from beyond the stars.",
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

export const PopupChestContains = ({ data }: Props) => {
  const { chestType, chestData } = data as PopupChestContains;
  const { background, title, ellipse, description } = CHEST_OPTIONS[chestType];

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

      <div className={styles.description}>{description}</div>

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
