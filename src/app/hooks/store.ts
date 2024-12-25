import { storeAutopilotCollectReward } from "../api/store/autopilot/collect-reward";
import { storeAutopilotStart } from "../api/store/autopilot/start";
import { storeAutopilotStatus } from "../api/store/autopilot/status";
import { storeItems } from "../api/store/configuration";
import { storePurchase } from "../api/store/purchase";
import { PolPickStoreItemType } from "../types/store/item-type";
import { useRevalidate } from "./revalidate";

export const useStore = () => {
  const revalidate = useRevalidate();

  const buyItem = (type: PolPickStoreItemType) =>
    storePurchase(type).then((response) => {
      revalidate();

      return response;
    });

  const getItems = () => storeItems();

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

  return {
    buyItem,
    getItems,
    autoPilotCollectReward,
    autoPilotStart,
    autoPilotStatus,
    revalidate,
  };
};
