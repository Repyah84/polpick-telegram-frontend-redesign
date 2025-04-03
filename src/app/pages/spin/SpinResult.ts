import { useEffect, useRef } from "react";
import { PolPickSlotMachineSpin } from "../../types/slot-machine/spin";
import { usePopup } from "../../hooks/popup";
import { PopupChestOpenData } from "../../widgets/popup-open-chest/PopupOpenChest";
import { PolPickSlotValue } from "../../types/slot-machine/slot-value";
import { ChestType } from "../../types/chest/chest-type";
import { useUserInfo } from "../../hooks/user-info";
import { PolPickUserInfo } from "../../types/user/user-info";
import { useGames } from "../../hooks/games";

const SPIN_REWARD_ADAPTER: Partial<{ [key in PolPickSlotValue]: ChestType }> = {
  common_chest: "CommonChest",
  legendary_chest: "LegendaryChest",
};

export const useSpinResult = (
  isLongPress: boolean,
  showResult: boolean,
  userInfo: PolPickUserInfo | null,
  slotsResult: PolPickSlotMachineSpin | null,
  spinStart: () => void,
  stopAutoSpin: () => void
) => {
  const chestOpenResultTimer = useRef<ReturnType<typeof setTimeout> | null>(
    null
  );

  const { openPopup } = usePopup();
  const { userStateRevalidate } = useUserInfo();
  const { updateGames, slotsResult: animationSlotResult } = useGames();

  useEffect(() => {
    if (!isLongPress || userInfo === null || userInfo.energy === 0) {
      stopAutoSpin();

      return;
    }

    if (animationSlotResult === null) {
      spinStart();
    }
  }, [animationSlotResult]);

  useEffect(() => {
    if (slotsResult === null || slotsResult.reward === null || !showResult) {
      return;
    }

    updateGames({ slotsResult });

    const reward = SPIN_REWARD_ADAPTER[slotsResult.reward.value];

    let timer: ReturnType<typeof setTimeout> | null = null;

    if (reward !== undefined) {
      stopAutoSpin();

      timer = setTimeout(() => {
        openPopup({
          type: "chest-open",
          data: {
            chestType: reward,
          } satisfies PopupChestOpenData,
          action: popupAction,
        });
      }, 3500);
    }

    return () => {
      if (chestOpenResultTimer.current !== null) {
        clearTimeout(chestOpenResultTimer.current);

        chestOpenResultTimer.current = null;
      }

      if (timer !== null) {
        clearTimeout(timer);

        timer = null;
      }
    };
  }, [showResult]);

  useEffect(() => {
    if (slotsResult === null || slotsResult.reward === null) {
      stopAutoSpin();
    }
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
