import { PolPickSlotValue } from "./slot-value";

export interface PolPickSlot {
  readonly name: string;
  readonly value: PolPickSlotValue;
  readonly coinReward?: number;
}
