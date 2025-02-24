import styles from "./Title.module.scss";
import coin from "../../../../../assets/img/webp/coin.webp";
import { Hero } from "../hero/Hero";

interface TitleProps {
  text: string;
  coins: number;
  descr: string;
}

export const Title = ({ text, coins, descr }: TitleProps) => {
  return (
    <div className={styles.mainContainer}>
      <Hero />

      <div className={styles.absoluteContainer}>
        <h1 className={styles.mainText}>{text}</h1>

        <div className={styles.subtitleContainer}>
          <span className={styles.coinsQuantity}>{coins}</span>

          <img src={coin} alt="coin" />

          <span className={styles.subtitle}>for everyone</span>
        </div>

        <p className={styles.descr}>{descr}</p>
      </div>
    </div>
  );
};
