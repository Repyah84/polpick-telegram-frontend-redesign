import { PopupBooster, PopupBoosterData } from "../popup-booster/PopupBooster";
import { OrionComponent } from "../../components/orion/Orion";

import SlotIcon from "../../../assets/img/svg/slot-icon.svg";

import styles from "./PopupLuckySpin.module.scss";

export interface LuckySpinData extends PopupBoosterData {
  readonly charges: number;
  readonly chargesUsed: number;
}

interface PopupLuckySpinProps {
  readonly data: unknown;
}

export const PopupLuckySpin = ({ data }: PopupLuckySpinProps) => {
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const { charges, chargesUsed, ...popupData } = data as LuckySpinData;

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
      {...popupData}
    />
  );
};
