import { useContext } from "react";
import { storeAutopilotCollectReward } from "../api/store/autopilot/collect-reward";
import { storeAutopilotStart } from "../api/store/autopilot/start";
import { storeAutopilotStatus } from "../api/store/autopilot/status";
import { storePurchase } from "../api/store/purchase";
import { StoreStateContext } from "../contexts/store";
import { PolPickStoreItemType } from "../types/store/item-type";
import { storeItems } from "../api/store/configuration";

export const useStore = () => {
  const storeContext = useContext(StoreStateContext);

  if (storeContext === null) {
    throw new Error("StoreStateContext not defined");
  }

  const { boosters, setBoosters } = storeContext;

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

    if (boosters === null) {
      throw new Error("Can`t get boosters");
    }

    setBoosters(boosters.categories);
  };

  return {
    buyItem,
    autoPilotCollectReward,
    autoPilotStart,
    autoPilotStatus,
    getStoreItems,
    boosters,
  };
};
