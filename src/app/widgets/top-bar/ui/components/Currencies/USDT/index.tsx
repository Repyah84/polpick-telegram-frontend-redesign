import styles from "./USDTCurrency.module.scss";

import USDTImage from "../../../../../../../assets/img/webp/usdt.webp";

export const USDTCurrency = ({
  currencyAmount,
}: {
  currencyAmount: string;
}) => (
  <div className={styles.cardContainer}>
    <div className={styles.cardIcon}>
      <img src={USDTImage} alt="USDT" />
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
