import { BoosterWidgetData } from "../../../types/boosters/booster-widget-data";
import { LuckySpinStatus } from "../../../types/store/lucky-spin-status";

interface PopupData {
  boosterTimer: number;
  charges: number;
  chargesUsed: number;
}

interface CalculateAutopilotBoosterDataResult {
  boosterData: BoosterWidgetData;
  popupData: PopupData;
}

export const calculateLuckySpinData = (
  luckySpinStatus: LuckySpinStatus | null,
  getLuckySpinStatus: () => void
): CalculateAutopilotBoosterDataResult => {
  if (luckySpinStatus === null) {
    return {
      boosterData: {
        isVisible: false,
        name: "Lucky spins",
        time: 0,
        type: "lucky-spin",
      },
      popupData: {
        boosterTimer: 0,
        charges: 0,
        chargesUsed: 0,
      },
    };
  }

  const currentTime = new Date().getTime();
  const boosterTime = Math.max(luckySpinStatus.boosterEndTime - currentTime, 0);

  return {
    boosterData: {
      isVisible: luckySpinStatus.isActive,
      name: "Lucky spins",
      time: boosterTime,
      type: "lucky-spin",
      timeOverHandler: getLuckySpinStatus,
    },
    popupData: {
      boosterTimer: boosterTime,
      charges: luckySpinStatus.charges,
      chargesUsed: luckySpinStatus.chargesUsed,
    },
  };
};
