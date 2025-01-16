import coin from "../../../../../assets/img/webp/coin.webp";
import robot from "../../../../../assets/img/svg/robot.svg";
import { ListItem } from "../listItem/ListItem";
import styles from "./List.module.scss";
import { getReferrals, getReferralsInfo } from "../../../../api/friends/get";
import { useEffect, useState } from "react";
import { PolPickReferral } from "../../../../types/referrals/referral";

export const List = () => {
  const [list, setList] = useState<PolPickReferral[]>([]);
  const [total, setTotal] = useState(0);
  const [coins, setCoins] = useState(0);

  useEffect(() => {
    getReferrals().then((data) => {
      setList(data?.items ?? []);
      setTotal(() => data?.total ?? 0);
    });
    getReferralsInfo().then((data) => {
      setCoins(data?.totalEarned ?? 0);
    });
  }, []);

  return (
    <div className={styles.listContainer}>
      <div className={styles.header}>
        <span>{`${total} ${total > 1 ? "friends" : "friend"}`}</span>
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
