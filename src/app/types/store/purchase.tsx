import { PolpickPurchaseCategory } from "./purchase-category";
import { PolpickPurchaseItem } from "./purchase-item";
import { PolpickPurchaseType } from "./purchase-type";

export interface PolpickStorePurchase {
  id: string;
  purchaseItems: PolpickPurchaseItem[];
  imageUrl: string;
  price: number;
  category: PolpickPurchaseCategory;
  currency: "USD";
  discount: number;
  type: PolpickPurchaseType;
}
