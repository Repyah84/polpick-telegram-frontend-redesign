import styles from "./ListItem.module.scss";
import coin from "../../../../../assets/img/svg/coin_rare.svg";

interface ListItemProps {
  img: string;
  name: string;
  profit: string;
}

export const ListItem = ({ img, name, profit }: ListItemProps) => {
  return (
    <div className={styles.listItem}>
      <div className={styles.name}>
        <img src={img} alt="avatar" className={styles.img} />
        <span>{name}</span>
      </div>
      <div className={styles.profit}>
        <span>Total profit</span>
        <div className={styles.coinsQnt}>
          <span>{profit}</span>
          <img src={coin} alt="coin" />
        </div>
      </div>
    </div>
  );
};
