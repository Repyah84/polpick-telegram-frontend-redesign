import { PolPickRewardDaily } from "./reward-daily";

export interface PolpickRewards {
  readonly rewards: PolPickRewardDaily[];
  readonly isClaimed: boolean;
  readonly currentDay: number;
}
