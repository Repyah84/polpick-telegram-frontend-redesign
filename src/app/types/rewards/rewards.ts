import { PolPickRewardDaily } from "./reward-daily";

export interface PolpickRewards {
  readonly dailyRewards: PolPickRewardDaily[];
  readonly isClaimedToday: boolean;
}
