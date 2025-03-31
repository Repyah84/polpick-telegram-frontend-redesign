import { BoosterWidgetData } from "../../../types/boosters/booster-widget-data";
import { PolPickStoreAutoPilotStatus } from "../../../types/store/auto-pilot-status";

interface PopupData {
  boosterTimer: number;
  currentValue: number;
  maxValue: number;
  canCollectReward: boolean;
  activeTime: number;
}

interface CalculateAutopilotBoosterDataResult {
  boosterData: BoosterWidgetData;
  popupData: PopupData;
}

export const calculateAutopilotBoosterData = (
  autopilotStatus: PolPickStoreAutoPilotStatus | null,
  getAutoPilotStatus: () => void
): CalculateAutopilotBoosterDataResult => {
  if (autopilotStatus === null) {
    return {
      popupData: {
        boosterTimer: 0,
        currentValue: 0,
        maxValue: 0,
        canCollectReward: false,
        activeTime: 0,
      },
      boosterData: {
        name: "Autopilot",
        type: "autopilot",
        time: 0,
        isVisible: false,
      },
    };
  }

  const currentDateTime = new Date().getTime();

  const timeDifference = Math.max(
    autopilotStatus.boosterEndTime - currentDateTime,
    0
  );
  const rest = timeDifference % 1000;
  const clearTime = rest === 0 ? timeDifference : timeDifference - rest + 1000;
  const autopilotCurrentValue =
    (autopilotStatus.maxFarm *
      (autopilotStatus.activeTime - (clearTime > 0 ? clearTime : 0))) /
    autopilotStatus.activeTime;
  const isVisibleAutopilot =
    autopilotStatus.isPurchased &&
    (autopilotStatus.active || !autopilotStatus.rewardReceived);

  return {
    popupData: {
      boosterTimer: clearTime,
      currentValue: autopilotCurrentValue,
      maxValue: autopilotStatus.maxFarm,
      canCollectReward: autopilotStatus.rewardReceived,
      activeTime: autopilotStatus.activeTime,
    },
    boosterData: {
      name: "Autopilot",
      type: "autopilot",
      time: clearTime,
      isVisible: isVisibleAutopilot,
      timeOverHandler: getAutoPilotStatus,
    },
  };
};
