import { createContext, Dispatch, SetStateAction } from "react";

import { Astronaut } from "../types/astronaut/astronaut";
import { WithdrawConfig } from "../types/withdraw/withdraw-config";

export interface AstronautWithdrawConfig {
  astronaut: Astronaut;
  withdrawConfig: WithdrawConfig;
}

export interface ContextWithdraw {
  astronautWithdrawConfig: AstronautWithdrawConfig | null;
  setAstronautWithdrawConfig: Dispatch<
    SetStateAction<AstronautWithdrawConfig | null>
  >;
}

export const WithdrawStateContext = createContext<ContextWithdraw | null>(null);
