import { Autopilot } from "./ui/Autopilot/Autopilot";
import { EnergyUpgrade } from "./ui/EnergyUpgrade/EnergyUpgrade";
import { useStore } from "../../hooks/store";
import { PolPickStoreItem } from "../../types/store/item";
import { PolPickStoreItemType } from "../../types/store/item-type";
import { Astronaut } from "../../types/astronaut/astronaut";

import styles from "./BoostersPermanent.module.scss";

const GetBooster = ({
  item,
  astronaut,
}: {
  readonly item: PolPickStoreItem;
  readonly astronaut: Astronaut;
}) => {
  if (item.type === PolPickStoreItemType.AUTO_PILOT) {
    return <Autopilot autoPilot={item} astronaut={astronaut} />;
  }

  if (item.type === PolPickStoreItemType.ROCKET_UPDATES) {
    return <EnergyUpgrade {...item} />;
  }

  return <></>;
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
        ?.items.map((item) => (
          <GetBooster key={item.id} item={item} astronaut={astronaut} />
        ))}
    </div>
  );
};
