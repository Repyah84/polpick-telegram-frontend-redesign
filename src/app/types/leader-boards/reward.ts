import { PolPickLeaderBoardRewardsType } from "./rewards-type";

export interface PolPickLeaderBoard {
  readonly type: PolPickLeaderBoardRewardsType;
  readonly amount: number;
}
