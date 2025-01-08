import { UserChests } from "./user-chests";

import { ChestType } from "../chest/chest-type";

interface ChestAndPrice {
  amount: number;
  price: number;
  chestType: ChestType;
}

export interface PolPickUserInfo {
  readonly id: number;
  readonly energy: number;
  readonly energyRefillTime: number;
  readonly balance: number;
  readonly chests: UserChests;
  readonly maxEnergy: number;
  readonly chestsAndPrices: ChestAndPrice[];
}
