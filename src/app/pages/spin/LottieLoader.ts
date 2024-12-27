import { PolPickSlotValue } from "../../types/slot-machine/slot-value";

export type LottieLoadData = {
  key: PolPickSlotValue;
  value: () => Promise<{ default: unknown }>;
};

export const ANIMATION_LOADER_DATA: LottieLoadData[] = [
  // { key: "coin_bag", value: () => import("../../../assets/lotties/coin.json") },
  // {
  //   key: "coin_treasure",
  //   value: () => import("../../../assets/lotties/coins_treasure.json"),
  // },
  // {
  //   key: "common_chest",
  //   value: () => import("../../../assets/lotties/chest_common.json"),
  // },
  // {
  //   key: "energy_refill",
  //   value: () => import("../../../assets/lotties/energy.json"),
  // },
  // {
  //   key: "legendary_chest",
  //   value: () => import("../../../assets/lotties/chest_legendary.json"),
  // },
  // {
  //   key: "multiplier_2x",
  //   value: () => import("../../../assets/lotties/multiplier_2x.json"),
  // },
  // {
  //   key: "multiplier_3x",
  //   value: () => import("../../../assets/lotties/multiplier_3x.json"),
  // },
  // {
  //   key: "multiplier_5x",
  //   value: () => import("../../../assets/lotties/multiplier_5x.json"),
  // },
  // {
  //   key: "energy_fixed",
  //   value: () => import("../../../assets/lotties/energy.json"),
  // },
];
