import { PolPickStoreAutoPilot } from "./auto-pilot";
import { PolPickStoreDoubleReward } from "./double-rewards";
import { PolPickStoreLuckySpin } from "./lucky-spin";
import { PolPickStoreEnergyRecharge } from "./recharge-energy";
import { PolPickStoreRocketUpdates } from "./rocket-updates";

export type PolPickStoreItem =
  | PolPickStoreEnergyRecharge
  | PolPickStoreRocketUpdates
  | PolPickStoreDoubleReward
  | PolPickStoreAutoPilot
  | PolPickStoreLuckySpin;
