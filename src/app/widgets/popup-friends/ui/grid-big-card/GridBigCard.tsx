import coin from "../../../../../assets/img/svg/coin_rare.svg";
import star from "../../../../../assets/img/svg/friend-star.svg";
import robot from "../../../../../assets/img/svg/robot.svg";
import goldRobot from "../../../../../assets/img/svg/gold-robot.svg";
import styles from "./GridBigCard.module.scss";

interface BigCardProps {
  reward: number;
  income: number;
  isPremium: boolean;
}

export const GridBigCard = ({ reward, income, isPremium }: BigCardProps) => {
  return (
    <div className={styles.bigCard} id={isPremium ? styles.premium : "common"}>
      {isPremium ? <img src={star} alt="star" className={styles.star} /> : null}
      {isPremium ? (
        <img src={goldRobot} alt="robot" className={styles.robot} />
      ) : (
        <img src={robot} alt="robot" className={styles.robot} />
      )}

      <div className={styles.bigCardContent}>
        <div className={styles.bigCardContentItem}>
          <span>Instant reward:</span>

          <div className={styles.coins}>
            <span>{reward}</span>

            <img src={coin} alt="coin" />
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
