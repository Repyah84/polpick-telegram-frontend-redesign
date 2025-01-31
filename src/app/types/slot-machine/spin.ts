import { PolPickSlotsReward } from "./reward";
import { PolPickSlot } from "./slot";

export interface PolPickSlotMachineSpin {
  readonly slots: PolPickSlot[];
  readonly totalCoins: number;
  readonly reward: PolPickSlotsReward | null;
}
