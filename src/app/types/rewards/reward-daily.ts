import { RewardItem } from "./reward-item";

export interface PolPickRewardDaily {
  readonly amount: number;
  readonly isClaimed: boolean;
  readonly nextDay: number;
  readonly rewards: RewardItem[];
}
