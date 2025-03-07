import { useStore } from "../../hooks/store";
import { BoosterStoreWidget } from "../../widgets/booster-store/BoosterStore";

import styles from "./BoostersTemporary.module.scss";

export const BoostersTemporaryPage = () => {
  const { boosters } = useStore();

  return (
    <div className={styles.temporaryContainer}>
      {boosters
        .find((value) => value.name === "Temporary")
        ?.items.map((item) => (
          <BoosterStoreWidget key={item.id} item={item} />
        ))}
    </div>
  );
};
