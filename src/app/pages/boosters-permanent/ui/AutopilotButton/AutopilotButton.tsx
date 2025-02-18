import { FC } from "react";
import { ButtonCommon } from "../../../../components/button-common/ButtonCommon";

import styles from "./AutopilotButton.module.scss";
import { TimerComponent } from "../../../../components/timer/Timer";
import { EarnComponent } from "../../../../components/earn/Earn";

interface AutopilotButtonProps {
  readonly isActive: boolean;
  readonly isBtnDisabled: boolean;
  readonly onButtonClick: () => void;
  readonly hasPrice: boolean;
  readonly clearTime: number;
  readonly timerOver: () => void;
  readonly isUserHaveLevel2: boolean;
  readonly isAllChargesUsed: boolean;
  readonly receivedReward: boolean;
  readonly price: number;
}

export const AutopilotButton: FC<AutopilotButtonProps> = ({
  clearTime,
  hasPrice,
  isActive,
  isAllChargesUsed,
  isBtnDisabled,
  isUserHaveLevel2,
  onButtonClick,
  price,
  receivedReward,
  timerOver,
}) => {
  return (
    <div className={styles.buttonContainer}>
      <ButtonCommon
        buttonColor={isActive ? "accept" : "primary"}
        className={styles.button}
        disabled={isBtnDisabled}
        onClick={onButtonClick}
      >
        <div
          className={styles.buttonContent}
          is-not-centered={hasPrice.toString()}
          is-active={`${isActive}`}
        >
          {isActive ? (
            <>
              <span className={styles.activeBtn}>Active</span>

              <TimerComponent
                run={true}
                time={clearTime}
                timerOver={timerOver}
              />
            </>
          ) : hasPrice ? (
            <>
              <span>{!isUserHaveLevel2 ? "Locked" : "Buy"}</span>
              <EarnComponent value={price} className={styles.coins} />
            </>
          ) : isAllChargesUsed && !isActive && receivedReward ? (
            <span className={styles.buttonLimit}>You raced limit</span>
          ) : (
            <span className={styles.collectButtonContent}>
              {receivedReward && !isAllChargesUsed ? "Start" : "Collect"}
            </span>
          )}
        </div>
      </ButtonCommon>
    </div>
  );
};
