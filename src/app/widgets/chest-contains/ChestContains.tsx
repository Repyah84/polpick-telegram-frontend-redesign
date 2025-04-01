import { DetailedHTMLProps, FC, HTMLAttributes, ReactNode } from "react";
import { mergeClassNames } from "../../libs/spinner/utils";
import { ChestType } from "../../types/chest/chest-type";

// Chests backgrounds
import MeteorBackground from "../../../assets/img/svg/chest-backgrounds/meteor.svg";
import StarlightBackground from "../../../assets/img/svg/chest-backgrounds/starlight.svg";
import GalacticBackground from "../../../assets/img/svg/chest-backgrounds/galactic.svg";
import EternalBackground from "../../../assets/img/svg/chest-backgrounds/eternal.svg";

import PinkAstronaut from "../../../assets/img/webp/pink-astronaut.webp";

import styles from "./ChestContains.module.scss";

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
    title: "Galactic Chest",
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

interface Props
  extends DetailedHTMLProps<HTMLAttributes<HTMLDivElement>, HTMLDivElement> {
  readonly type: ChestType;
  readonly amount?: number;
  readonly chestContainsContent?: ReactNode;
  readonly imageUrl?: string;
}

export const ChestContains: FC<Props> = ({
  type,
  amount,
  chestContainsContent,
  className,
  imageUrl,
  ...props
}) => {
  const { chestBackground, title } = chestParameters[type];

  return (
    <div className={mergeClassNames(styles.container, className)} {...props}>
      <div className={styles.chestWrapper}>
        <img className={styles.chest} src={imageUrl} alt="Chest" />
        <img
          className={styles.chestBg}
          src={chestBackground}
          alt="Chest Background"
        />
      </div>

      {chestContainsContent && (
        <div className={styles.buttonWrapper}>{chestContainsContent}</div>
      )}

      <div className={styles.rectangle}>
        <div className={styles.wrapper}>
          <div className={styles.leftPart} />
          <div className={styles.centerPart}>
            <div className={styles.topSection}>
              <div className={styles.topLine}>
                <div
                  className={mergeClassNames(styles.topLeftLine, styles.line)}
                />
                <div className={styles.topCenterLine} />
                <div
                  className={mergeClassNames(styles.topRightLine, styles.line)}
                />
              </div>
            </div>

            <div className={styles.bottomSection}>
              <div className={styles.bottomLine}>
                <div
                  className={mergeClassNames(
                    styles.bottomLeftLine,
                    styles.line
                  )}
                />
                <div className={styles.bottomCenterLine} />
                <div
                  className={mergeClassNames(
                    styles.bottomRightLine,
                    styles.line
                  )}
                />
              </div>
            </div>
          </div>
          <div className={styles.rightPart} />
        </div>

        <div className={styles.chestTypeAndAmount}>
          <span className={styles.chestType}>{title}</span>
          {amount ? <span className={styles.chestAmount}>{amount}</span> : ""}
        </div>
      </div>

      <div className={styles.pinkAstronaut}>
        <img src={PinkAstronaut} alt="Pink Astronaut" />
      </div>
    </div>
  );
};
