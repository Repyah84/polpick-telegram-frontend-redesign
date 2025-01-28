import { PolPickRewardType } from "./reward-type";

export interface RewardItem {
  readonly amount: number;
  readonly type: PolPickRewardType;
}
