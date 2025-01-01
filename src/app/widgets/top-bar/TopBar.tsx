import CurrencyCount from "./ui/components/CurrencyCount";

import { mergeClassNames } from "../../libs/spinner/utils";

import styles from "./ui/TopBar.module.scss";

export const TopBarWidget = () => {
  return (
    <div className={styles.container}>
      <div className={styles.topBarWrapper}>
        <div className={styles.hotYellowLineContainer}>
          <div className={styles.hotYellowLine} />
        </div>

        <div className={styles.cardWrapper}>
          <CurrencyCount
            currencyAmount={3231}
            type="meteor"
            currencyPerHour="0.004"
          />
          <CurrencyCount currencyAmount={2000} type="rocket" />
          <CurrencyCount currencyAmount={1853} type="usdt" />
        </div>

        <div className={styles.topBarContent}>
          <div className={styles.topBarBg} />
          <div className={styles.leftPart} />
          <div className={styles.centerPart}>
            <div className={styles.topSection}>
              <div className={styles.topLine}>
                <div
                  className={mergeClassNames(styles.topLeftLine, styles.line)}
                />
                <div className={styles.topCenterLine} />
                <div
                  className={mergeClassNames(styles.topRightLine, styles.line)}
                />
              </div>
            </div>

            <div className={styles.bottomSection}>
              <div className={styles.bottomLine}>
                <div
                  className={mergeClassNames(
                    styles.bottomLeftLine,
                    styles.line
                  )}
                />
                <div className={styles.bottomCenterLine} />
                <div
                  className={mergeClassNames(
                    styles.bottomRightLine,
                    styles.line
                  )}
                />
              </div>
            </div>
          </div>
          <div className={styles.rightPart} />
        </div>

        <div className={styles.skyBlueLineContainer}>
          <div className={styles.skyBlueLine} />
        </div>
      </div>
    </div>
  );
};
