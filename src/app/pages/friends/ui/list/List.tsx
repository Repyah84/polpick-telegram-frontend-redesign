import coin from "../../../../../assets/img/svg/coin_rare.svg";
import robot from "../../../../../assets/img/svg/robot.svg";
import { ListItem } from "../listItem/ListItem";
import styles from "./List.module.scss";

export const List = () => {
  return (
    <div className={styles.listContainer}>
      <div className={styles.header}>
        <span>13 Friends</span>
        <div className={styles.coins}>
          <span>53,873</span>
          <img src={coin} alt="" />
        </div>
      </div>
      <div className={styles.listItems}>
        <ListItem img={robot} name="Linda evangelista" profit="3,873" />
        <ListItem img={robot} name="Linda evangelista" profit="3,873" />
        <ListItem img={robot} name="Linda evangelista" profit="3,873" />
        <ListItem img={robot} name="Linda evangelista" profit="3,873" />
      </div>
    </div>
  );
};
