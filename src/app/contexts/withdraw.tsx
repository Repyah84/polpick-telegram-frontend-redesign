import {
  createContext,
  Dispatch,
  memo,
  ReactNode,
  SetStateAction,
  useEffect,
  useState,
} from "react";

import { Astronaut } from "../types/astronaut/astronaut";
import { WithdrawConfig } from "../types/withdraw/withdraw-config";
import { getAstronaut } from "../api/astronaut/get-astronaut";
import { getWithdrawConfig } from "../api/withdraw/get-withdraw-config";

interface AstronautWithdrawConfig {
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

export const WithdrawContext = memo(({ children }: { children: ReactNode }) => {
  const [astronautWithdrawConfig, setAstronautWithdrawConfig] =
    useState<AstronautWithdrawConfig | null>(null);

  useEffect(() => {
    void Promise.all([getAstronaut(), getWithdrawConfig()]).then(
      ([astronaut, withdrawConfig]) => {
        if (astronaut === null || withdrawConfig === null) {
          return;
        }

        setAstronautWithdrawConfig({
          astronaut,
          withdrawConfig,
        });
      }
    );
  }, []);

  return (
    <WithdrawStateContext.Provider
      value={{
        astronautWithdrawConfig,
        setAstronautWithdrawConfig,
      }}
    >
      {children}
    </WithdrawStateContext.Provider>
  );
});
