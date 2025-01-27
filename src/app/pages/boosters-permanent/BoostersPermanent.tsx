import { Card } from "../boosters/ui/card/Card";
import styles from "./BoostersPermanent.module.scss";
export const BoostersPermanentPage = () => {
  return (
    <div className={styles.permanentContainer}>
      <Card
        type="buy"
        title="Lucky Spins"
        descr="For the next 10 minutes get extra chance to win rare rewards from slot machine"
      />
      <Card
        type="buy"
        title="Lucky Spins"
        descr="For the next 10 minutes get extra chance to win rare rewards from slot machine"
      />
      <Card
        type="buy"
        title="Lucky Spins"
        descr="For the next 10 minutes get extra chance to win rare rewards from slot machine"
      />
    </div>
  );
};
