import { createContext, Dispatch, SetStateAction } from "react";
import { SpinAnimationResource } from "../types/spine-animations/animation-effects-resource";

export interface SpineEffects {
  readonly resource: SpinAnimationResource | null;
  readonly setResource: Dispatch<SetStateAction<SpinAnimationResource | null>>;
}

export const EffectsContext = createContext<SpineEffects | null>(null);
