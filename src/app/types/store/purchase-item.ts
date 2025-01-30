import { PurchaseItemType } from "./purchase-item-type";

export interface PolpickPurchaseItem {
  readonly value: number;
  readonly type: PurchaseItemType;
}
