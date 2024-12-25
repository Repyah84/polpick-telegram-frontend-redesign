import { PolPickStoreItemType } from "./item-type";

export interface PolPickStorePurchaseResponse {
  readonly itemType: PolPickStoreItemType;
  readonly price: number;
  readonly status: "Success";
}
