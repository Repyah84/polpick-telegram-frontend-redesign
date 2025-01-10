import { mergeClassNames } from "../../libs/spinner/utils";
import { DetailedHTMLProps } from "react";
import { MeteorWidget } from "./ui/meteor/Meteor";
import { RocketWidget } from "./ui/rocket/Rocket";

import styles from "./TopBar.module.scss";

//TODO move in to function
// const formattedCurrencyAmount = currencyAmount
// .toString()
// .replace(/\B(?=(\d{3})+(?!\d))/g, ",");

export const TopBarWidget = ({
  className,
  ...props
}: DetailedHTMLProps<React.HTMLAttributes<HTMLDivElement>, HTMLDivElement>) => (
  <div {...props} className={mergeClassNames(styles.container, className)}>
    <div className={styles.topBarWrapper}>
      <div className={styles.hotYellowLineContainer}>
        <div className={styles.hotYellowLine} />
      </div>

      <div className={styles.cardWrapper}>
        <MeteorWidget
          className={styles.card}
          currencyAmount={1000}
          currencyPerHour={0.004}
        />

        <RocketWidget currencyAmount={500} className={styles.card} />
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
                className={mergeClassNames(styles.bottomLeftLine, styles.line)}
              />
              <div className={styles.bottomCenterLine} />
              <div
                className={mergeClassNames(styles.bottomRightLine, styles.line)}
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
