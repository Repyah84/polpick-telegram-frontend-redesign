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

export interface ContextWithdraw {
  astronaut: Astronaut | null;
  withdrawConfig: WithdrawConfig | null;
  setAstronaut: Dispatch<SetStateAction<Astronaut | null>>;
  setWithdrawConfig: Dispatch<SetStateAction<WithdrawConfig | null>>;
}

export const WithdrawStateContext = createContext<ContextWithdraw | null>(null);

export const WithdrawContext = memo(({ children }: { children: ReactNode }) => {
  const [astronaut, setAstronaut] = useState<Astronaut | null>(null);
  const [withdrawConfig, setWithdrawConfig] = useState<WithdrawConfig | null>(
    null
  );

  useEffect(() => {
    (async () => await loadData())();
  }, []);

  const loadData = () =>
    Promise.all([
      getAstronaut().then((response) => {
        if (response !== null) {
          setAstronaut(response);
        }
      }),
      getWithdrawConfig().then((response) => {
        if (response !== null) {
          setWithdrawConfig(response);
        }
      }),
    ]);

  return (
    <WithdrawStateContext.Provider
      value={{
        astronaut,
        setAstronaut,
        withdrawConfig,
        setWithdrawConfig,
      }}
    >
      {children}
    </WithdrawStateContext.Provider>
  );
});
