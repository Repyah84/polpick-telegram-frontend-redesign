import { PolPickStoreItemBase } from "./item-base";
import { PolPickStoreItemType } from "./item-type";

export interface PolPickStoreDoubleReward extends PolPickStoreItemBase {
  readonly type: PolPickStoreItemType.DOUBLE_REWARD;
  readonly price: number;
  readonly activeTime: number;
  readonly timeUntilNextUse: number;
}
