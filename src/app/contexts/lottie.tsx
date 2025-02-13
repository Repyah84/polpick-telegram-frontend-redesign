import { createContext, memo, ReactNode, useEffect, useState } from "react";
import { PolPickSlotValue } from "../types/slot-machine/slot-value";

export type LottieLoadDataKey =
  | PolPickSlotValue
  | "multiplier_2x_loop"
  | "multiplier_2x_win"
  | "multiplier_2x_lose"
  | "multiplier_3x_loop"
  | "multiplier_3x_win"
  | "multiplier_3x_lose"
  | "multiplier_5x_loop"
  | "multiplier_5x_win"
  | "multiplier_5x_lose"
  | "rocketandcoins";

type LottieLoadData = {
  readonly key: LottieLoadDataKey;
  value: () => Promise<{ default: unknown }>;
};

type LottieData = Record<LottieLoadDataKey, unknown>;

export interface LottieState {
  lottie: LottieData;
  setLottie: React.Dispatch<React.SetStateAction<LottieData>>;
}

const LOADER_DATA: LottieLoadData[] = [
  { key: "coin_bag", value: () => import("../../assets/lotties/coin.json") },
  {
    key: "coin_treasure",
    value: () => import("../../assets/lotties/coins_treasure.json"),
  },
  {
    key: "common_chest",
    value: () => import("../../assets/lotties/chest_common.json"),
  },
  {
    key: "energy_refill",
    value: () => import("../../assets/lotties/energy.json"),
  },
  {
    key: "legendary_chest",
    value: () => import("../../assets/lotties/chest_legendary.json"),
  },
  {
    key: "multiplier_2x",
    value: () => import("../../assets/lotties/multiplier_2x.json"),
  },
  {
    key: "multiplier_3x",
    value: () => import("../../assets/lotties/multiplier_3x.json"),
  },
  {
    key: "multiplier_5x",
    value: () => import("../../assets/lotties/multiplier_5x.json"),
  },
  {
    key: "energy_fixed",
    value: () => import("../../assets/lotties/energy.json"),
  },
  {
    key: "multiplier_2x_loop",
    value: () => import("../../assets/lotties/multiplier_2x_loop.json"),
  },
  {
    key: "multiplier_2x_lose",
    value: () => import("../../assets/lotties/multiplier_2x_lose.json"),
  },
  {
    key: "multiplier_2x_win",
    value: () => import("../../assets/lotties/multiplier_2x_win.json"),
  },
  {
    key: "multiplier_3x_loop",
    value: () => import("../../assets/lotties/multiplier_3x_loop.json"),
  },
  {
    key: "multiplier_3x_lose",
    value: () => import("../../assets/lotties/multiplier_3x_lose.json"),
  },
  {
    key: "multiplier_3x_win",
    value: () => import("../../assets/lotties/multiplier_3x_win.json"),
  },
  {
    key: "multiplier_5x_loop",
    value: () => import("../../assets/lotties/multiplier_5x_loop.json"),
  },
  {
    key: "multiplier_5x_lose",
    value: () => import("../../assets/lotties/multiplier_5x_lose.json"),
  },
  {
    key: "multiplier_5x_win",
    value: () => import("../../assets/lotties/multiplier_5x_win.json"),
  },
  {
    key: "rocketandcoins",
    value: () => import("../../assets/lotties/rocketandcoins.json"),
  },
];

export const LottieStateContext = createContext<LottieState | null>(null);

export const LottieContext = memo(({ children }: { children: ReactNode }) => {
  const [lottie, setLottie] = useState<LottieData>({} as LottieData);

  useEffect(() => {
    new Promise<LottieData>((resolve) => {
      let index = LOADER_DATA.length;

      const data = {} as LottieData;

      for (const { key, value } of LOADER_DATA) {
        value()
          .then((module) => {
            data[key] = module.default;
          })
          .finally(() => {
            index--;

            if (index === 0) {
              resolve(data);
            }
          });
      }
    }).then((data) => {
      setLottie(() => data);
    });
  }, []);

  return (
    <LottieStateContext.Provider
      value={{
        lottie,
        setLottie,
      }}
    >
      {children}
    </LottieStateContext.Provider>
  );
});
