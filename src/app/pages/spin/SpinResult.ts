import { useEffect, useRef } from "react";
import { PolPickSlotMachineSpin } from "../../types/slot-machine/spin";
import { usePopup } from "../../hooks/popup";
import { PopupChestOpenData } from "../../widgets/popup-open-chest/PopupOpenChest";
import { PolPickSlotValue } from "../../types/slot-machine/slot-value";
import { ChestType } from "../../types/chest/chest-type";
import { useUserInfo } from "../../hooks/user-info";

const SPIN_REWARD_ADAPTER: Partial<{ [key in PolPickSlotValue]: ChestType }> = {
  common_chest: "CommonChest",
  legendary_chest: "LegendaryChest",
};

export const useSpinResult = (
  isLongPress: boolean,
  slotsResult: PolPickSlotMachineSpin | null,
  animationTime: number,
  spinStart: () => void,
  stopAutoSpin: () => void
) => {
  const chestOpenResultTimer = useRef<ReturnType<typeof setTimeout> | null>(
    null
  );

  const { openPopup } = usePopup();
  const { userStateRevalidate } = useUserInfo();

  useEffect(() => {
    if (slotsResult === null) {
      stopAutoSpin();

      return;
    }

    let timer: ReturnType<typeof setTimeout> | null = null;

    if (isLongPress) {
      timer = setTimeout(spinStart, animationTime + 2000);
    }

    return () => {
      if (timer !== null) {
        clearTimeout(timer);

        timer = null;
      }
    };
  }, [isLongPress, slotsResult]);

  useEffect(() => {
    if (slotsResult === null || slotsResult.reward === null) {
      return;
    }

    const reward = SPIN_REWARD_ADAPTER[slotsResult.reward.value];

    if (reward === undefined) {
      return;
    }

    stopAutoSpin();

    const timer = setTimeout(() => {
      openPopup({
        type: "chest-open",
        data: {
          chestType: reward,
        } satisfies PopupChestOpenData,
        action: popupAction,
      });
    }, animationTime + 1000);

    return () => {
      if (chestOpenResultTimer.current !== null) {
        clearTimeout(chestOpenResultTimer.current);

        chestOpenResultTimer.current = null;
      }

      clearTimeout(timer);
    };
  }, [slotsResult]);

  const popupAction = async () => {
    chestOpenResultTimer.current = setTimeout(() => {
      openPopup({
        type: "chest-open-result",
        action: async () => userStateRevalidate(),
      });
    }, 300);
  };
};
