import { FC } from "react";

import { PopupBooster, PopupBoosterData } from "../popup-booster/PopupBooster";
import { OrionComponent } from "../../components/orion/Orion";

import SlotIcon from "../../../assets/img/svg/slot-icon.svg";

import styles from "./PopupLuckySpin.module.scss";
import { Counter } from "../../pages/boosters/ui/counter/Counter";

export interface LuckySpinData extends PopupBoosterData {
  readonly boosterTimer: number;
  readonly charges: number;
  readonly chargesUsed: number;
}

interface PopupLuckySpinProps {
  readonly data: unknown;
  readonly onClose: () => void;
}

export const PopupLuckySpin: FC<PopupLuckySpinProps> = ({ data }) => {
  const { charges, chargesUsed, boosterTitle, ...popupData } =
    data as LuckySpinData;

  return (
    <PopupBooster
      boosterImage={
        <div className={styles.imageContainer}>
          <OrionComponent
            className={styles.orion}
            orionColor="darkBlue"
            orionType="multi"
          />

          <img className={styles.image} src={SlotIcon} alt="slot" />
        </div>
      }
      boosterContent={<></>}
      boosterTitle={
        <div className={styles.title}>
          {boosterTitle}
          <Counter
            total={charges}
            used={chargesUsed}
            id={styles.customCounter}
          />
        </div>
      }
      {...popupData}
    />
  );
};
