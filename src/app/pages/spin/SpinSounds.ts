import { useEffect, useState } from "react";
import { useSound } from "../../hooks/sounds";
import { PolPickSlotMachineSpin } from "../../types/slot-machine/spin";
import { SOUND_RESULT } from "./SoundsResult";

export const useSpinSounds = (
  gameStarted: boolean,
  showResult: boolean,
  slotsResult: PolPickSlotMachineSpin | null
) => {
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
      const result = SOUND_RESULT.get(slotsResult.reward.value);

      if (result === undefined) {
        return;
      }

      startPlaySound(result);
    }
  }, [showResult]);

  return { slotSpinStep, setSlotSpinStep, startPlaySound, stopSound };
};
