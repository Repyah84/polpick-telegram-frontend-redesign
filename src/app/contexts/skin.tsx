import { createContext, Dispatch, SetStateAction } from "react";

import { Astronaut } from "../types/astronaut/astronaut";

export interface AstronautSkin {
  readonly userSkin: Astronaut | null;
  readonly setUserSkin: Dispatch<SetStateAction<Astronaut | null>>;
}

export const SkinContext = createContext<AstronautSkin | null>(null);
