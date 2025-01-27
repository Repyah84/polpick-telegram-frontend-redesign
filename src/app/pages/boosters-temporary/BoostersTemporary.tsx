import { CardTemporary } from "./ui/cardTemporary/CardTemporary";
import styles from "./BoostersTemporary.module.scss";

export const BoostersTemporaryPage = () => {
  return (
    <div className={styles.temporaryContainer}>
      <CardTemporary
        type="buy"
        title="Lucky Spins"
        descr="For the next 10 minutes get extra chance to win rare rewards from slot machine"
      />
      <CardTemporary
        type="refresh"
        title="Lucky Spins"
        descr="The more friends you invite, the higher the instant payout for them"
      />
      <CardTemporary
        type="active"
        title="Lucky Spins"
        descr="For the next 10 minutes get extra chance to win rare rewards from slot machine"
      />
    </div>
  );
};
