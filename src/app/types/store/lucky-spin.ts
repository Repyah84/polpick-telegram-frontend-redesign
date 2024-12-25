import { PolPickStoreItemBase } from "./item-base";
import { PolPickStoreItemType } from "./item-type";

export interface PolPickStoreLuckySpin extends PolPickStoreItemBase {
  readonly type: PolPickStoreItemType.LUCKY_SPIN;
  readonly activeTime: number;
  readonly timeUntilNextUse: number;
  readonly price: number;
}
