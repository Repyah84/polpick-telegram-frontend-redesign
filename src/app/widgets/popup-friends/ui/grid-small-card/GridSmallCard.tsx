import styles from "./GridSmallCard.module.scss";
import coin from "../../../../../assets/img/svg/coin_rare.svg";
import tgStar from "../../../../../assets/img/svg/friend-star.svg";
interface SmallCardProps {
  count: string;
  coins: string;
  coinsPremium: string;
}

export const GridSmallCard = ({
  count,
  coins,
  coinsPremium,
}: SmallCardProps) => {
  return (
    <div className={styles.card}>
      <div className={styles.cardHeader}>
        <span>{count}</span>
      </div>

      <div className={styles.cardContent}>
        <div className={styles.common}>
          <img src={coin} alt="coin" />
          <span>{coins}</span>
        </div>

        <div className={styles.common} id={styles.premium}>
          <img src={tgStar} alt="star" className={styles.star} />
          <img src={coin} alt="coin" />
          <span>{coinsPremium}</span>
        </div>
      </div>
    </div>
  );
};
