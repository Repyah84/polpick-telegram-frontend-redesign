import coin from "../../../../../assets/img/webp/coin.webp";
import tgStar from "../../../../../assets/img/svg/friend-star.svg";

import styles from "./GridSmallCard.module.scss";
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
        <span>{count.replace(/ /g, "")}</span>
      </div>

      <div className={styles.cardContent}>
        <div className={styles.common}>
          <img width={18} height={18} src={coin} alt="coin" />

          <span>{coins}</span>
        </div>

        <div className={styles.common} id={styles.premium}>
          <img src={tgStar} alt="star" className={styles.star} />

          <img width={18} height={18} src={coin} alt="coin" />
          <span>{coinsPremium}</span>
        </div>
      </div>
    </div>
  );
};
