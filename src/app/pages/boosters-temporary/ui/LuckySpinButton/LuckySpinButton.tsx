import { FC } from "react";
import { ButtonCommon } from "../../../../components/button-common/ButtonCommon";
import { EarnComponent } from "../../../../components/earn/Earn";
import { TimerComponent } from "../../../../components/timer/Timer";

import styles from "./LuckySpinButton.module.scss";
import { BoosterStatus } from "../../../../types/boosters/booster-status";

interface LuckySpinButtonProps {
  readonly isStatusBuy: boolean;
  readonly price: number;
  readonly onButtonClick: () => void;
  readonly counterTime: number;
  readonly getStoreItems: () => void;
  readonly status: BoosterStatus;
}

export const LuckySpinButton: FC<LuckySpinButtonProps> = ({
  isStatusBuy,
  onButtonClick,
  price,
  counterTime,
  getStoreItems,
  status,
}) => {
  return (
    <div className={styles.buttonWrapper}>
      <ButtonCommon
        buttonColor={isStatusBuy ? "primary" : "accept"}
        className={styles.button}
        onClick={onButtonClick}
      >
        {isStatusBuy ? (
          <div className={styles.buttonContent}>
            <span>Buy</span>
            <EarnComponent value={price} className={styles.coins} />
          </div>
        ) : (
          <span className={styles.timerButtonContent}>
            <span className={styles.mr4}>
              {status === "refresh" ? "Refresh in" : "Active"}
            </span>
            <TimerComponent run time={counterTime} timerOver={getStoreItems} />
          </span>
        )}
      </ButtonCommon>
    </div>
  );
};
