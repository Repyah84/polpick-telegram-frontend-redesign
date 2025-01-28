import { ChestType } from "./chest-type";
import { ChestRewardDataItem } from "./get-chest-rewards-response";

export interface ChestRewardInfo {
  rewards: ChestRewardDataItem[];
  openUrl: string;
  chestType: ChestType;
}
