import { configuration } from "../../api/config/configurations";
import { leaderBoardUpdateTime } from "../../api/leader-board/time";
import { PolPickConfig } from "../../types/config";
import { PolPickLeaderBoardUpdateTime } from "../../types/leader-boards/time";

export type LeaderboardPageResolve = [
  PolPickLeaderBoardUpdateTime | null,
  PolPickConfig | null
];

export const LeaderboardResolve = (): Promise<LeaderboardPageResolve> =>
  Promise.all([leaderBoardUpdateTime(), configuration()]);
