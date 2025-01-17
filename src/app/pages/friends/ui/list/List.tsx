import { ListItem } from "../listItem/ListItem";
import { PolPickReferrals } from "../../../../types/referrals/referrals";
import { InfiniteScroll } from "../../../../components/infinite-scroll/InfiniteScroll";

import coin from "../../../../../assets/img/webp/coin.webp";
import robot from "../../../../../assets/img/svg/robot.svg";

import styles from "./List.module.scss";

interface ListProps {
  readonly referrals: PolPickReferrals;
  readonly coins: number;
  readonly observerEventFn: () => void;
}

export const List = ({
  referrals: { items, total },
  coins,
  observerEventFn,
}: ListProps) => {
  return (
    <div className={styles.listContainer}>
      <div className={styles.header}>
        <span>{`${total} ${total && total > 1 ? "friends" : "friend"}`}</span>

        <div className={styles.coins}>
          <span>{coins}</span>

          <img className={styles.image} src={coin} alt="" />
        </div>
      </div>

      <InfiniteScroll
        observerEventFn={observerEventFn}
        observeOffset={10}
        className={styles.listItems}
      >
        {items.map((item) => (
          <ListItem
            key={item.id}
            img={robot}
            name={item.name}
            profit={item.earned.toString()}
          />
        ))}
      </InfiniteScroll>
    </div>
  );
};
