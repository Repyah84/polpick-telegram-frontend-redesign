import { useStore } from "../../hooks/store";
import { BoosterStoreWidget } from "../../widgets/booster-store/BoosterStore";

import styles from "./BoostersPermanent.module.scss";

export const BoostersPermanentPage = () => {
  const { boosters, astronaut } = useStore();

  if (astronaut === null) {
    return <h3>Boosters permanent data isn't valid [astronaut]</h3>;
  }

  return (
    <div className={styles.permanentContainer}>
      {boosters
        .find((v) => v.name === "Permanent")
        ?.items.map((item) => (
          <BoosterStoreWidget key={item.id} item={item} astronaut={astronaut} />
        ))}
    </div>
  );
};
