import { AutopilotCard } from "./ui/Autopilot/Autopilot";

import { useStore } from "../../hooks/store";

import styles from "./BoostersPermanent.module.scss";
import { PolPickStoreItemType } from "../../types/store/item-type";
import { EnergyUpgrade } from "./ui/EnergyUpgrade/EnergyUpgrade";

export const BoostersPermanentPage = () => {
  const { boosters } = useStore();

  return (
    <div className={styles.permanentContainer}>
      {boosters
        .find((v) => v.name === "Permanent")
        ?.items.map((item) => {
          if (item.type === PolPickStoreItemType.AUTO_PILOT) {
            return <AutopilotCard key={item.id} {...item} />;
          }

          if (item.type === PolPickStoreItemType.ROCKET_UPDATES) {
            return <EnergyUpgrade key={item.id} {...item} />;
          }

          return;
        })}
    </div>
  );
};
