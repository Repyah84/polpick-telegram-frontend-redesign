import { UserChests } from "./user-chests";
import { ChestAndPrice } from "../chest/chest-and-price";
import { ChestConfig } from "../chest/chest-config";

export interface PolPickUserInfo {
  readonly id: number;
  readonly energy: number;
  readonly energyRefillTime: number;
  readonly balance: number;
  readonly chests: UserChests;
  readonly maxEnergy: number;
  readonly chestsAndPrices: ChestAndPrice[];
  readonly chestsConfig: ChestConfig[];
}
