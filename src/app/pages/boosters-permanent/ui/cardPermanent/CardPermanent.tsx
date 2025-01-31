import styles from "./CardPermanent.module.scss";
import battery from "../../../../../assets/img/webp/battery-up.webp";
import { ButtonCommon } from "../../../../components/button-common/ButtonCommon";
import { EarnComponent } from "../../../../components/earn/Earn";
import { Counter } from "../../../boosters/ui/counter/Counter";

interface CardPermanentProps {
  title: string;
  descr: string;
  isActive: boolean;
}

export const CardPermanent = ({
  title,
  descr,
  isActive,
}: CardPermanentProps) => {
  return (
    <div className={`${styles.card} ${!isActive && styles.unactive}`}>
      <img src={battery} alt="" className={styles.avatar} />
      <div className={styles.headerContainer}>
        <h2 className={styles.header}>{title}</h2>
        <p className={styles.description}>{descr}</p>
      </div>
      <div className={styles.reward}>
        <div className={styles.rewardItem}>
          <EarnComponent value={100} className={styles.earn} />
          <Counter
            total={3}
            avaible={0}
            className={styles.count}
            id={!isActive ? styles.countGray : ""}
          />
        </div>
      </div>
      <div className={styles.buttonContainer}>
        {!isActive && <p className={styles.warning}>Reach level 2 to unlock</p>}
        <ButtonCommon buttonColor="primary" className={styles.button}>
          <div className={styles.buttonContent}>
            Upgrade <EarnComponent value={100} className={styles.coins} />
          </div>
        </ButtonCommon>
      </div>
    </div>
  );
};
