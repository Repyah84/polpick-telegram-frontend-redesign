import { ReactNode } from "react";

import { Autopilot } from "./ui/Autopilot/Autopilot";
import { EnergyUpgrade } from "./ui/EnergyUpgrade/EnergyUpgrade";

import { useStore } from "../../hooks/store";

import { PolPickStoreItem } from "../../types/store/item";
import { PolPickStoreItemType } from "../../types/store/item-type";
import { PolPickStoreAutoPilot } from "../../types/store/auto-pilot";
import { PolPickStoreRocketUpdates } from "../../types/store/rocket-updates";

import styles from "./BoostersPermanent.module.scss";
import { Astronaut } from "../../types/astronaut/astronaut";

const getBooster = (item: PolPickStoreItem, astronaut: Astronaut) => {
  const items = new Map<PolPickStoreItemType, ReactNode>([
    [
      PolPickStoreItemType.AUTO_PILOT,
      <Autopilot
        key={item.id}
        {...(item as PolPickStoreAutoPilot)}
        astronaut={astronaut}
      />,
    ],
    [
      PolPickStoreItemType.ROCKET_UPDATES,
      <EnergyUpgrade key={item.id} {...(item as PolPickStoreRocketUpdates)} />,
    ],
  ]);

  return items.get(item.type);
};

export const BoostersPermanentPage = () => {
  const { boosters, astronaut } = useStore();

  if (astronaut === null) {
    return <h3>Boosters permanent data isn't valid [astronaut]</h3>;
  }

  return (
    <div className={styles.permanentContainer}>
      {boosters
        .find((v) => v.name === "Permanent")
        ?.items.map((item) => getBooster(item, astronaut))}
    </div>
  );
};
