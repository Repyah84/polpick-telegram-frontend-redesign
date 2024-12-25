import { PolPickStoreItemBase } from "./item-base";
import { PolPickStoreItemType } from "./item-type";

export interface PolPickStoreRocketUpdates extends PolPickStoreItemBase {
  readonly type: PolPickStoreItemType.ROCKET_UPDATES;
  readonly price: number[];
  readonly maxUpdates: number;
  readonly additionNumber: number;
  readonly currentStep: number;
}
