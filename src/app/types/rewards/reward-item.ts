import { PolPickRewardType } from "./reward-type";

export interface RewardItem {
  readonly count: number;
  readonly name: string;
  readonly value: PolPickRewardType;
}
