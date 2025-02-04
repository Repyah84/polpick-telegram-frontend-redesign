import { RewardItem } from "./reward-item";

export interface PolPickRewardDaily {
  readonly isClaimed: boolean;
  readonly day: number;
  readonly rewards: RewardItem[];
  readonly imageUrl: string;
}
