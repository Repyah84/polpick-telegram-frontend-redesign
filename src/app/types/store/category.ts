import { PolPickStoreItem } from "./item";

export interface PolPickStoreCategory {
  readonly id: number;
  readonly name: "Temporary" | "Permanent";
  readonly items: PolPickStoreItem[];
}
