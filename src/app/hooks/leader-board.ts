import { leaderBoardLastRewardClaim } from "../api/leader-board/last-rewards-claim";
import { PolPickLeaderBoardType } from "../types/leader-boards/type";
import { useRevalidate } from "./revalidate";

export const useLeaderBoard = () => {
  const revalidate = useRevalidate();

  const leaderBoarRewardClaim = (
    leaderBoardType: PolPickLeaderBoardType = "coins"
  ) => leaderBoardLastRewardClaim(leaderBoardType);

  return { leaderBoarRewardClaim, revalidate };
};
