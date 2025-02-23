import coin from "../../../../../assets/img/webp/coin.webp";
import star from "../../../../../assets/img/svg/friend-star.svg";
import robot from "../../../../../assets/img/webp/robot.webp";
import goldRobot from "../../../../../assets/img/webp/robot-premium.webp";
import styles from "./GridBigCard.module.scss";

interface BigCardProps {
  reward: number;
  income: number;
  isPremium: boolean;
}

export const GridBigCard = ({ reward, income, isPremium }: BigCardProps) => {
  return (
    <div className={styles.bigCard} id={isPremium ? styles.premium : "common"}>
      <div className={styles.imageContainer}>
        {isPremium && (
          <img
            width={20}
            height={20}
            src={star}
            alt="star"
            className={styles.star}
          />
        )}

        <img
          src={isPremium ? goldRobot : robot}
          alt="robot"
          className={styles.robot}
        />
      </div>

      <div className={styles.bigCardContent}>
        <div className={styles.bigCardContentItem}>
          <span>Instant reward:</span>

          <div className={styles.coins}>
            <span>{reward}</span>

            <img width={18} height={18} src={coin} alt="coin" />
          </div>
        </div>

        <div className={styles.bigCardContentItem}>
          <span>Percentage of income: </span>

          <p className={styles.percent}>{income}%</p>
        </div>
      </div>
    </div>
  );
};
