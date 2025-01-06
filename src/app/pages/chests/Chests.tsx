import { Chest } from "./ui/chest/Chest";

import styles from "./Chests.module.scss";

export const ChestsPage = () => {
  return (
    <div className={styles.chestsContainer}>
      <h2 className={styles.title}>Chests</h2>

      <div className={styles.chestListWrapper}>
        <div className={styles.chestList}>
          <Chest chestAmount={10} chestPrice={1} type="meteor" />
          <Chest chestAmount={5} chestPrice={2} type="starlight" />
          <Chest chestAmount={3} chestPrice={3} type="galactic" />
          <Chest chestAmount={0} chestPrice={5} type="eternal" />
        </div>
      </div>
    </div>
  );
};
