import { PolPickStoreItemBase } from "./item-base";
import { PolPickStoreItemType } from "./item-type";

export interface PolPickStoreEnergyRecharge extends PolPickStoreItemBase {
  readonly type: PolPickStoreItemType.RECHARGE_ENERGY;
  readonly charges: number;
  readonly timeUntilNextUse: number;
  readonly chargesUsed: number;
  readonly usageLimitCooldownRemaining: number;
}
