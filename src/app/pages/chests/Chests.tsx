import { Chest } from "./ui/chest/Chest";

import styles from "./Chests.module.scss";
import { useEffect, useState } from "react";
import { ChestsResolve } from "./Chests.resolve";
import { PolPickUserInfo } from "../../types/user/user-info";

export const ChestsPage = () => {
  const [userInfo, setUserInfo] = useState<PolPickUserInfo>();

  useEffect(() => {
    (async () => {
      const [data] = await ChestsResolve();

      if (data) {
        setUserInfo(data);
      }
    })();
  }, []);

  return (
    <div className={styles.chestsContainer}>
      <h2 className={styles.title}>Chests</h2>

      <div className={styles.chestListWrapper}>
        <div className={styles.chestList}>
          {userInfo &&
            userInfo.chestsAndPrices
              .sort((c1, c2) => c1.price - c2.price)
              .map(({ amount, price, chestType }) => (
                <Chest
                  chestAmount={amount}
                  chestPrice={price}
                  type={chestType}
                />
              ))}
        </div>
      </div>
    </div>
  );
};
