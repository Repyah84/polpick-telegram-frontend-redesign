import coin from "../../../../../assets/img/webp/coin.webp";

import styles from "./ListItem.module.scss";

interface ListItemProps {
  img: string;
  name: string;
  profit: string;
}

export const ListItem = ({ img, name, profit }: ListItemProps) => {
  return (
    <div className={styles.listItem}>
      <div className={styles.name}>
        <img src={img} alt="avatar" />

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
