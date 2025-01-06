import { configuration } from "../../api/config/configurations";
import { ratesHistory } from "../../api/rates/history";
import { tradingGraph } from "../../api/trading-graph/trading-graph";
import { getUserInfo } from "../../api/users/info";
import { PolPickConfig } from "../../types/config";
import { PolPickRate } from "../../types/rates/rate";
import { TradingGraph } from "../../types/trading-graph";
import { PolPickUserInfo } from "../../types/user/user-info";

export type PredictPageResolve = [
  PolPickUserInfo | null,
  PolPickRate[] | null,
  PolPickConfig | null,
  TradingGraph | null
];

export interface PredictPageResolveComplete {
  readonly userInfo: PolPickUserInfo;
  readonly rates: PolPickRate[];
  readonly config: PolPickConfig;
  readonly trading: TradingGraph;
}

export const PredictResolve = (): Promise<PredictPageResolve> =>
  Promise.all([getUserInfo(), ratesHistory(), configuration(), tradingGraph()]);
