import { Counter } from "../../../boosters/ui/counter/Counter";
import { LuckySpinButton } from "../LuckySpinButton/LuckySpinButton";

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
  const isStatusBuy = status === "buy";

  const buyTemporaryBooster = () => {
    buyItem(type);
  };

  const onButtonClick = () => {
    if (isStatusBuy) {
      buyTemporaryBooster();
      return;
    }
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

      <LuckySpinButton
        counterTime={counterTime}
        getStoreItems={getStoreItems}
        isStatusBuy={isStatusBuy}
        onButtonClick={onButtonClick}
        price={price}
        status={status}
      />
    </div>
  );
};
