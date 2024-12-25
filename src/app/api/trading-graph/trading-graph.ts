import { API_URL } from "../../const/api-url";
import { TradingGraph } from "../../types/trading-graph";
import { request } from "../utils/request";
import { userIdHeaderRequest } from "../utils/user-id-header-request";

export const tradingGraph = (): Promise<TradingGraph | null> =>
  request(() =>
    fetch(
      `${API_URL}/trading-graph?order[endTime]=DESC&take=100`,
      userIdHeaderRequest({ method: "GET" })
    )
  );
