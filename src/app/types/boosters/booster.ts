import { PolPickBoosterType } from "./type";

export interface PolPickBooster {
  readonly id: number;
  readonly name: string;
  readonly type: PolPickBoosterType;
  readonly price: number;
  readonly charges: number;
  readonly chargesUsed: number;
  readonly timeUntilNextUse: number;
}
