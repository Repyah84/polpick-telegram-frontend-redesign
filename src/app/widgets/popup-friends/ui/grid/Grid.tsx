import { PopupFriendsData } from "../../PopupFriends";
import { GridBigCard } from "../grid-big-card/GridBigCard";
import { GridSmallCard } from "../grid-small-card/GridSmallCard";
import styles from "./Grid.module.scss";

export const Grid = ({ data }: { data: PopupFriendsData }) => {
  return (
    <div className={styles.container}>
      <div className={styles.col}>
        <GridBigCard
          reward={data.reward.coins}
          income={data.reward.percentage}
          isPremium={false}
        />
        <div className={styles.row}>
          <GridSmallCard
            count="0-7"
            coins={data.dayly[0].common}
            coinsPremium={data.dayly[0].common}
          />
          <GridSmallCard
            count="8-14"
            coins={data.dayly[1].common}
            coinsPremium={data.dayly[1].common}
          />
        </div>
      </div>
      <div className={styles.col}>
        <GridBigCard
          reward={data.rewardPremium.coins}
          income={data.rewardPremium.percentage}
          isPremium={true}
        />
        <div className={styles.row}>
          <GridSmallCard
            count="15-21"
            coins={data.dayly[2].common}
            coinsPremium={data.dayly[2].common}
          />
          <GridSmallCard
            count="22-28"
            coins={data.dayly[3].common}
            coinsPremium={data.dayly[3].common}
          />
        </div>
      </div>
    </div>
  );
};
