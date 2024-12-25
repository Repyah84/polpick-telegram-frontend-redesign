import { UserChests } from "./user-chests";
export interface PolPickUserInfo {
  readonly id: number;
  readonly energy: number;
  readonly energyRefillTime: number;
  readonly balance: number;
  readonly chests: UserChests;
  readonly maxEnergy: number;
}
