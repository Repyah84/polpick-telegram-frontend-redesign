import { SingleChestReward } from "./chest-rewards";

export interface ChestRewardDataItem {
  type: SingleChestReward;
  amount: number;
}

export interface ChestRewardResponse {
  readonly index: number;
  readonly reward: ChestReward;
}

export interface ChestRewardsResponse {
  openUrl: string;
  rewardUrl: string;
  data: ChestRewardDataItem[];
}

export type ChestReward = Omit<ChestRewardsResponse, "rewardUrl">;
