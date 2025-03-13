import { Autopilot } from "../../pages/boosters-permanent/ui/Autopilot/Autopilot";
import { EnergyUpgrade } from "../../pages/boosters-permanent/ui/EnergyUpgrade/EnergyUpgrade";
import { LuckySpin } from "../../pages/boosters-temporary/ui/LuckySpin/LuckySpin";
import { Astronaut } from "../../types/astronaut/astronaut";
import { PolPickStoreItem } from "../../types/store/item";
import { PolPickStoreItemType } from "../../types/store/item-type";

type Props = {
  readonly item: PolPickStoreItem;
  readonly astronaut?: Astronaut;
};

export const BoosterStoreWidget = ({ item, astronaut }: Props) => {
  if (
    astronaut !== undefined &&
    item.type === PolPickStoreItemType.AUTO_PILOT
  ) {
    return <Autopilot autoPilot={item} astronaut={astronaut} />;
  }

  if (item.type === PolPickStoreItemType.ROCKET_UPDATES) {
    return <EnergyUpgrade {...item} />;
  }

  if (item.type === PolPickStoreItemType.LUCKY_SPIN) {
    return <LuckySpin {...item} />;
  }

  return <></>;
};
