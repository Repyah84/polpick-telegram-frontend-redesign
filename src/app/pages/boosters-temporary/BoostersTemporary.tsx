import { CardTemporary } from "./ui/cardTemporary/CardTemporary";
import styles from "./BoostersTemporary.module.scss";
import { BoostersTemporaryResolve } from "./BostersTemporary.resolver";
import { useEffect, useState } from "react";
import { PolPickBoostersResponse } from "../../types/boosters/response";

export const BoostersTemporaryPage = () => {
  const [booserList, setBooserList] =
    useState<PolPickBoostersResponse | null>();
  useEffect(() => {
    BoostersTemporaryResolve().then((list) => setBooserList(list));
  }, []);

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
