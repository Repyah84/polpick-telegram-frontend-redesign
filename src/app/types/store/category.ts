import { PolPickStoreItem } from "./item";

export interface PolPickStoreCategory {
  readonly id: number;
  readonly name: string;
  readonly items: PolPickStoreItem[];
}
