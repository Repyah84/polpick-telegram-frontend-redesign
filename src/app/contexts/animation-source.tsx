import { createContext, Dispatch, SetStateAction } from "react";
import { SpineAnimationSourceData } from "../types/spine-animations/animation-source";

export interface SpineAnimationSource {
  readonly resource: SpineAnimationSourceData[];
  readonly setResource: Dispatch<SetStateAction<SpineAnimationSourceData[]>>;
}

export const SpineAnimationSourceContext =
  createContext<SpineAnimationSource | null>(null);
