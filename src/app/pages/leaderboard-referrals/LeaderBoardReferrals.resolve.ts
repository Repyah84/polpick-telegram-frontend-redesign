import { leaderBoardReferrals } from "../../api/leader-board/referrals";
import { PolPickLeaderBoardResponseData } from "../../types/leader-boards/response";

export type LeaderBoardReferralsPaeResolve =
  PolPickLeaderBoardResponseData | null;

export const LeaderBoardReferralsResolve =
  (): Promise<LeaderBoardReferralsPaeResolve> => leaderBoardReferrals();
