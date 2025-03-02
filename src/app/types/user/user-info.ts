import { UserChests } from "./user-chests";
import { ChestAndPrice } from "../chest/chest-and-price";
import { ChestConfig } from "../chest/chest-config";
import { PolpickMeteorInfo } from "../meteor-info";

export interface PolPickUserInfo {
  readonly id: number;
  readonly energy: number;
  readonly energyRefillTime: number;
  readonly balance: number;
  readonly chests: UserChests;
  readonly maxEnergy: number;
  readonly chestsAndPrices: ChestAndPrice[];
  readonly chestsConfig: ChestConfig[];
  readonly meteorInfo: PolpickMeteorInfo;
  readonly walletAddress: string | null;
  readonly usdtBalance: number;
  readonly completedTutorialReward: number;
  readonly minWithdrawAmount: number;
}
