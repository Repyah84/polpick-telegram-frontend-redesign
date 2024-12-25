import { ChestExchange } from "./chest-exchange";
import { PolPickRewardsData } from "./leader-boards/leaderboard";

export interface PolPickConfig {
  readonly betAmounts: number[];
  readonly gameDuration: number;
  readonly maxEnergy: number;
  readonly questVerificationDelay: number;
  readonly chestExchange: ChestExchange;
  readonly leaderboard: PolPickRewardsData[];
}
