import { PolpickPurchaseCategory } from "./purchase-category";
import { PolpickPurchaseItem } from "./purchase-item";
import { PolpickPurchaseType } from "./purchase-type";

export interface PolpickStorePurchase {
  readonly id: string;
  readonly purchaseItems: PolpickPurchaseItem[];
  readonly imageUrl: string;
  readonly price: number;
  readonly category: PolpickPurchaseCategory;
  readonly currency: "USD";
  readonly discount: number;
  readonly type: PolpickPurchaseType;
}
