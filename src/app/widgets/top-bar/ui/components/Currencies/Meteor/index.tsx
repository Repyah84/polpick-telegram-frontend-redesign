import styles from "./MeteorCurrency.module.scss";

import MeteorIcon from "../../../../../../components/icons/meteor/MeteorIcon";

export const MeteorCurrency = ({
  currencyAmount,
  currencyPerHour,
}: {
  currencyAmount: string;
  currencyPerHour: string;
}) => (
  <div className={styles.cardContainer}>
    <div className={styles.cardIcon}>
      <MeteorIcon />
    </div>
    <div className={styles.card}>
      <div className={styles.cardBody}>
        <div className={styles.cardBorder} />

        <div className={styles.cardContent}>
          <div className={styles.cardText}>{currencyAmount}</div>
          <div className={styles.cardSubtextWrapper}>
            <div className={styles.cardSubtext}>{currencyPerHour}</div>

            <div className={styles.cardSubtextInfo}>per hour</div>
          </div>
        </div>
      </div>
    </div>
  </div>
);
