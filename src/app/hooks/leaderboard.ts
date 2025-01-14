import { useContext, useMemo } from "react";
import { LeaderboardStateContext } from "../contexts/leaderboard";

export const useLeaderBoard = () => {
  const context = useContext(LeaderboardStateContext);

  if (context === null) {
    throw new Error("LeaderboardStateContext is null");
  }

  const { leaderBoard, setLeaderboard } = context;

  const maxWinRewards = useMemo(() => {
    if (leaderBoard === null) {
      return "0";
    }

    const range = leaderBoard[leaderBoard.length - 1].rank;

    return range.includes("-") ? range.split("-")[1] : range;
  }, [leaderBoard]);

  const getRewards = (rank: number) => {
    if (leaderBoard === null || rank > Number(maxWinRewards)) {
      return null;
    }

    const rewardsList = Object.values(leaderBoard);

    for (const reward of rewardsList) {
      const ranks = reward.rank.split("-");

      console.log(
        Number(ranks[ranks.length - 1]),
        rank,
        Number(ranks[ranks.length - 1]) <= rank
      );

      if (rank <= Number(ranks[ranks.length - 1])) {
        return reward.rewards;
      }
    }

    return null;
  };

  return { leaderBoard, maxWinRewards, setLeaderboard, getRewards };
};
