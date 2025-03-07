import { createContext, Dispatch } from "react";

import { Astronaut } from "../types/astronaut/astronaut";

export interface AstronautSkin {
  readonly userSkin: Astronaut | null;
  readonly setUserSkin: Dispatch<React.SetStateAction<Astronaut | null>>;
}

export const BuildContext = createContext<AstronautSkin | null>(null);
