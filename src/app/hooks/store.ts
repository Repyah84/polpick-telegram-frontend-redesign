import { useContext } from "react";
import { storeAutopilotCollectReward } from "../api/store/autopilot/collect-reward";
import { storeAutopilotStart } from "../api/store/autopilot/start";
import { storeAutopilotStatus } from "../api/store/autopilot/status";
import { storePurchase } from "../api/store/purchase";
import { StoreStateContext } from "../contexts/store";
import { PolPickStoreItemType } from "../types/store/item-type";
import { useRevalidate } from "./revalidate";
import { storeItems } from "../api/store/configuration";

export const useStore = () => {
  const storeContext = useContext(StoreStateContext);

  if (storeContext === null) {
    throw new Error("StoreStateContext not defined");
  }

  const revalidate = useRevalidate();

  const buyItem = (type: PolPickStoreItemType) =>
    storePurchase(type).then((response) => {
      revalidate();

      getStoreItems();

      return response;
    });

  const autoPilotCollectReward = () =>
    storeAutopilotCollectReward().then((response) => {
      revalidate();

      return response;
    });

  const autoPilotStart = () =>
    storeAutopilotStart().then((response) => {
      revalidate();

      return response;
    });

  const autoPilotStatus = () => storeAutopilotStatus();

  const getStoreItems = async () => {
    const boosters = await storeItems();

    if (boosters === null) {
      throw new Error("Can`t get boosters");
    }

    storeContext.setBoosters(boosters.categories);
    revalidate();
  };

  return {
    buyItem,
    autoPilotCollectReward,
    autoPilotStart,
    autoPilotStatus,
    revalidate,
    getStoreItems,
    ...storeContext,
  };
};
