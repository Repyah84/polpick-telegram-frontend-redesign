import { PolPickGame } from "./game";

export interface TradingGraph {
  readonly items: PolPickGame[];
  readonly total: number;
}
