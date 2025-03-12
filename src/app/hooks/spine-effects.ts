import { useContext } from "react";
import { EffectsContext } from "../contexts/effects";

export const useSpineEffects = () => {
  const context = useContext(EffectsContext);

  if (context === null) {
    throw new Error("Effects context is not provide");
  }

  const { resource } = context;

  return { resource };
};
