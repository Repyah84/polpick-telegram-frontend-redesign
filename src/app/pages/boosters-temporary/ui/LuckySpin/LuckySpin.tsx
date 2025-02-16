import { EarnComponent } from "../../../../components/earn/Earn";
import { Counter } from "../../../boosters/ui/counter/Counter";
import { TimerComponent } from "../../../../components/timer/Timer";
import { ButtonCommon } from "../../../../components/button-common/ButtonCommon";

import { useStore } from "../../../../hooks/store";

import { PolPickStoreLuckySpin } from "../../../../types/store/lucky-spin";

import { BOOSTERS_DESCRIPTIONS } from "../../../../const/boosters-descriptions";

import styles from "./LuckySpin.module.scss";

import SlotIcon from "../../../../../assets/img/svg/slot-icon.svg";

export const LuckySpin = ({
  name,
  status,
  charges,
  chargesUsed,
  timeUntilNextUse,
  type,
  price,
}: PolPickStoreLuckySpin) => {
  const { buyItem, getStoreItems } = useStore();
  const counterTime = timeUntilNextUse - new Date().getTime();

  const buyTemporaryBooster = () => {
    buyItem(type);
  };

  const getButton = () => {
    if (status === "buy") {
      return (
        <ButtonCommon
          buttonColor="primary"
          className={styles.button}
          onClick={buyTemporaryBooster}
        >
          <div className={styles.buttonContent}>
            <span>Buy</span>
            <EarnComponent value={price} className={styles.coins} />
          </div>
        </ButtonCommon>
      );
    }

    return (
      <ButtonCommon buttonColor="active" className={styles.button}>
        <span className={styles.timerButtonContent}>
          <span className={styles.mr4}>
            {status === "refresh" ? "Refresh in" : "Active"}
          </span>
          <TimerComponent
            run={true}
            time={counterTime}
            timerOver={getStoreItems}
          />
        </span>
      </ButtonCommon>
    );
  };

  return (
    <div className={styles.cardWrapper}>
      <div className={`${styles.card} ${styles[status]}`}>
        <div className={styles.headerContainer}>
          <h2 className={styles.header}>{name}</h2>
          <p className={styles.description}>{BOOSTERS_DESCRIPTIONS[type]}</p>
        </div>
        <div className={styles.count}>
          <img src={SlotIcon} alt="slot" className={styles.slot} />
          <Counter
            used={chargesUsed}
            total={charges}
            className={styles.counter}
          />
        </div>
      </div>

      <div className={styles.buttonWrapper}>{getButton()}</div>
    </div>
  );
};
