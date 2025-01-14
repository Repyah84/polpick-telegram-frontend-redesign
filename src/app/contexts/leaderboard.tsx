import {
  createContext,
  Dispatch,
  memo,
  ReactNode,
  SetStateAction,
  useState,
} from "react";
import { PolPickRewardsData } from "../types/leader-boards/leaderboard";

export interface ContextState {
  leaderBoard: PolPickRewardsData[] | null;
  setLeaderboard: Dispatch<SetStateAction<PolPickRewardsData[] | null>>;
}

export const LeaderboardStateContext = createContext<ContextState | null>(null);

export const LeaderboardContext = memo(
  ({ children }: { children: ReactNode }) => {
    const [leaderBoard, setLeaderboard] = useState<PolPickRewardsData[] | null>(
      null
    );

    return (
      <LeaderboardStateContext.Provider
        value={{
          leaderBoard,
          setLeaderboard,
        }}
      >
        {children}
      </LeaderboardStateContext.Provider>
    );
  }
);
