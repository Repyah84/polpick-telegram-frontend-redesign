import { PolPickRewards } from "./leaderboard";
import { PolPickLeaderBoardType } from "./type";

export interface PolPickLeaderBardLastRewards extends PolPickRewards {
  readonly leaderBoardType: PolPickLeaderBoardType;
  readonly score: number;
  readonly isClaimed: false;
  readonly rank: number;
}
