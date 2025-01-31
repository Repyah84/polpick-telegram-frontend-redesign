import { configuration } from "../../api/config/configurations";
import { ratesHistory } from "../../api/rates/history";
import { tradingGraph } from "../../api/trading-graph/trading-graph";
import { PolPickConfig } from "../../types/config";
import { PolPickRate } from "../../types/rates/rate";
import { TradingGraph } from "../../types/trading-graph";

export type PredictPageResolve = [
  PolPickRate[] | null,
  PolPickConfig | null,
  TradingGraph | null
];

export const PredictResolve = (): Promise<PredictPageResolve> =>
  Promise.all([ratesHistory(), configuration(), tradingGraph()]);
