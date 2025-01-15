import { GridBigCard } from "../grid-big-card/GridBigCard";
import { GridSmallCard } from "../grid-small-card/GridSmallCard";
import styles from "./Grid.module.scss";

export const Grid = () => {
  return (
    <div className={styles.container}>
      <div className={styles.col}>
        <GridBigCard reward="3,873" income="%5-15" isPremium={false} />
        <div className={styles.row}>
          <GridSmallCard count="0-7" coins="3,873" coinsPremium="3,873" />
          <GridSmallCard count="8-14" coins="3,873" coinsPremium="3,873" />
        </div>
      </div>
      <div className={styles.col}>
        <GridBigCard reward="3,873" income="%5-15" isPremium={true} />
        <div className={styles.row}>
          <GridSmallCard count="15-21" coins="3,873" coinsPremium="3,873" />
          <GridSmallCard count="22-28" coins="3,873" coinsPremium="3,873" />
        </div>
      </div>
    </div>
  );
};
