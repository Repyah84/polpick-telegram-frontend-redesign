import { useEffect, useState } from "react";
import { useSound } from "../../hooks/sounds";

export const useSpinSounds = (gameStarted: boolean) => {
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

  return { slotSpinStep, setSlotSpinStep, startPlaySound, stopSound };
};
