import { memo, ReactNode, useState, useEffect } from "react";
import { getAstronaut } from "../api/astronaut/get-astronaut";
import { getWithdrawConfig } from "../api/withdraw/get-withdraw-config";
import {
  AstronautWithdrawConfig,
  WithdrawStateContext,
} from "../contexts/withdraw";

export const WithdrawContextProvider = memo(
  ({ children }: { children: ReactNode }) => {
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
  }
);
