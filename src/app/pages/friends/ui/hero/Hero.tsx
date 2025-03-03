import friends from "../../../../../assets/img/svg/friends.svg";
import styles from "./Hero.module.scss";

export function Hero() {
  return (
    <div className={styles.imageContainer}>
      <img src={friends} width={219} height={190} className={styles.image} />
    </div>
  );
}
