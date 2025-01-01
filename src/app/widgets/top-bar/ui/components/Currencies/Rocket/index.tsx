import styles from "./RocketCurrency.module.scss";

import RocketImage from "../../../../../../../assets/img/webp/rocket.webp";

export const RocketCurrency = ({
  currencyAmount,
}: {
  currencyAmount: string;
}) => (
  <div className={styles.cardContainer}>
    <div className={styles.cardIcon}>
      <img src={RocketImage} alt="rocket" />
    </div>
    <div className={styles.card}>
      <div className={styles.cardBody}>
        <div className={styles.cardBorder} />

        <div className={styles.cardContent}>
          <div className={styles.cardText}>{currencyAmount}</div>
        </div>
      </div>
    </div>
  </div>
);
