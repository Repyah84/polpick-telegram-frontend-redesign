import { useEffect, useRef, useState } from "react";
import { useSound } from "../../hooks/sounds";
import { SoundDataKey } from "../../contexts/sound";
import { PolPickSlotValue } from "../../types/slot-machine/slot-value";
import { PolPickSlotMachineSpin } from "../../types/slot-machine/spin";

export const useSpinSounds = (
  gameStarted: boolean,
  showResult: boolean,
  slotsResult: PolPickSlotMachineSpin | null
) => {
  const soundResult = useRef<Map<PolPickSlotValue, SoundDataKey>>(
    new Map([
      ["coin_bag", "slotWinCoin"],
      ["coin_treasure", "slotWinCoins"],
      ["common_chest", "slotWinChest"],
      ["legendary_chest", "slotWinChestLeg"],
      ["energy_refill", "slotWinEnergy"],
      ["multiplier_2x", "slotWinMultiplayer2"],
      ["multiplier_3x", "slotWinMultiplayer3"],
      ["multiplier_5x", "slotWinMultiplayer5"],
    ])
  );

  const [slotSpinStep, setSlotSpinStep] = useState(0);

  const { startPlaySound, stopSound } = useSound();

  useEffect(() => {
    if (gameStarted) {
      startPlaySound("slotsReelSpinLoop", true);
    } else {
      stopSound("slotsReelSpinLoop");

      setSlotSpinStep(0);
    }

    return () => {
      stopSound("slotsReelSpinLoop");

      setSlotSpinStep(0);
    };
  }, [gameStarted]);

  useEffect(() => {
    if (slotSpinStep === 1) {
      startPlaySound("slotReelStop1");
    }

    if (slotSpinStep === 2) {
      startPlaySound("slotReelStop2");
    }

    if (slotSpinStep === 3) {
      startPlaySound("slotReelStop3");
    }
  }, [slotSpinStep]);

  useEffect(() => {
    if (showResult && slotsResult && slotsResult.reward) {
      const result = soundResult.current.get(slotsResult.reward.value);

      if (result === undefined) {
        return;
      }

      startPlaySound(result);
    }
  }, [showResult]);

  return { slotSpinStep, setSlotSpinStep, startPlaySound, stopSound };
};
