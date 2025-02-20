import { PolPickStoreItemBase } from "./item-base";
import { PolPickStoreItemType } from "./item-type";

export interface PolPickStoreAutoPilot extends PolPickStoreItemBase {
  readonly type: PolPickStoreItemType.AUTO_PILOT;
  readonly price: number;
  readonly maxFarm: number;
  readonly activeTime: number;
  readonly charges: number;
  readonly farmingRate: number;
  readonly timeUntilNextUse: number;
  readonly isActive: boolean;
  readonly chargesUsed: number;
  readonly isPurchased: boolean;
  readonly boosterEndTime: number;
  readonly receivedReward: boolean;
}
