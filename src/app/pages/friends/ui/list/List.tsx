import coin from "../../../../../assets/img/webp/coin.webp";
import robot from "../../../../../assets/img/svg/robot.svg";
import { ListItem } from "../listItem/ListItem";
import styles from "./List.module.scss";
import { PolPickReferral } from "../../../../types/referrals/referral";

interface ListProps {
  list: PolPickReferral[] | null;
  total: number | null;
  coins: number | null;
}

export const List = ({ list, total, coins }: ListProps) => {
  return (
    <div className={styles.listContainer}>
      <div className={styles.header}>
        <span>{`${total} ${total && total > 1 ? "friends" : "friend"}`}</span>
        <div className={styles.coins}>
          <span>{coins}</span>
          <img src={coin} alt="" />
        </div>
      </div>
      <div className={styles.listItems}>
        {list?.map((item, i) => {
          return (
            <ListItem
              key={i}
              img={robot}
              name={item.name}
              profit={item.earned.toString()}
            />
          );
        })}
      </div>
    </div>
  );
};
