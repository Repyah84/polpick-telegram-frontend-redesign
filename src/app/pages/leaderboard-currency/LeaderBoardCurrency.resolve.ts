import { leaderBoardCoins } from "../../api/leader-board/coins";
import { PolPickLeaderBoardResponseData } from "../../types/leader-boards/response";

export type LeaderBoardCurrencyPageResolve =
  PolPickLeaderBoardResponseData | null;

export const LeaderBoardCurrencyResolve =
  (): Promise<LeaderBoardCurrencyPageResolve> => leaderBoardCoins();
