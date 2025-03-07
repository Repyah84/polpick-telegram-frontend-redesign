import { useContext } from "react";
import { storeAutopilotCollectReward } from "../api/store/autopilot/collect-reward";
import { storeAutopilotStart } from "../api/store/autopilot/start";
import { storeAutopilotStatus } from "../api/store/autopilot/status";
import { storePurchase } from "../api/store/purchase";
import { StoreStateContext } from "../contexts/store";
import { PolPickStoreItemType } from "../types/store/item-type";
import { storeItems } from "../api/store/configuration";
import { getAstronaut } from "../api/astronaut/get-astronaut";

export const useStore = () => {
  const storeContext = useContext(StoreStateContext);

  if (storeContext === null) {
    throw new Error("StoreStateContext not defined");
  }

  const { boosters, setBoosters, astronaut, setAstronaut } = storeContext;

  const buyItem = (type: PolPickStoreItemType) =>
    storePurchase(type).then((response) => {
      getStoreItems();

      return response;
    });

  const autoPilotCollectReward = () => storeAutopilotCollectReward();

  const autoPilotStart = () => storeAutopilotStart();

  const autoPilotStatus = () => storeAutopilotStatus();

  const getStoreItems = async () => {
    const boosters = await storeItems();
    const astronautConfig = await getAstronaut();

    if (boosters === null || astronautConfig === null) {
      throw new Error("Can`t get data [boosters][astronautConfig]");
    }

    setBoosters(boosters.categories);
    setAstronaut(astronautConfig);
  };

  return {
    buyItem,
    autoPilotCollectReward,
    autoPilotStart,
    autoPilotStatus,
    getStoreItems,
    boosters,
    astronaut,
  };
};
