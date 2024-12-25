import { PolPickLeaderBoard } from "./reward";

export interface PolPickRewards {
  readonly isWinner: boolean;
  readonly rewards: PolPickLeaderBoard[];
  readonly count: number;
}

export interface PolPickRewardsData extends PolPickRewards {
  readonly rank: string;
}
