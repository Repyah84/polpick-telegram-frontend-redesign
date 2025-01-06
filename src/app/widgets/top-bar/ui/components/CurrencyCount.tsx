import { FC } from "react";

import styles from "./Currency.module.scss";

import MeteorIcon from "../../../../../assets/img/svg/meteor.svg";
import RocketImage from "../../../../../assets/img/webp/rocket-coin.webp";

import { mergeClassNames } from "../../../../libs/spinner/utils";

interface CurrencyCountProps {
  currencyAmount: number;
  type: "meteor" | "rocket";
  currencyPerHour?: string;
}

interface CurrencyStyles {
  imageSrc: string;
  transformClassName: string;
  borderClassName: string;
}

const currencyStyles: Record<CurrencyCountProps["type"], CurrencyStyles> = {
  meteor: {
    imageSrc: MeteorIcon,
    transformClassName: "meteorTransform",
    borderClassName: "meteorBorder",
  },
  rocket: {
    imageSrc: RocketImage,
    transformClassName: "rocketTransform",
    borderClassName: "rocketBorder",
  },
};

export const CurrencyCount: FC<CurrencyCountProps> = ({
  currencyAmount,
  type,
  currencyPerHour = "",
}) => {
  const formattedCurrencyAmount = currencyAmount
    .toString()
    .replace(/\B(?=(\d{3})+(?!\d))/g, ",");
  const { imageSrc, transformClassName, borderClassName } =
    currencyStyles[type];

  return (
    <div className={styles.cardContainer}>
      <div
        className={mergeClassNames(styles.cardIcon, styles[transformClassName])}
      >
        <img src={imageSrc} alt={type} />
      </div>
      <div className={styles.card}>
        <div className={styles.cardBody}>
          <div
            className={mergeClassNames(
              styles.cardBorder,
              styles[borderClassName]
            )}
          />

          {type === "meteor" && (
            <div
              className={mergeClassNames(
                styles.cardContent,
                styles.meteorCardContent
              )}
            >
              <div className={styles.cardText}>{currencyAmount}</div>
              <div className={styles.cardSubtextWrapper}>
                <div className={styles.cardSubtext}>{currencyPerHour}</div>
                <div className={styles.cardSubtextInfo}>per hour</div>
              </div>
            </div>
          )}

          {type === "rocket" && (
            <div className={styles.cardContent}>
              <div className={styles.cardText}>{formattedCurrencyAmount}</div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
