import { API_URL } from "../../const/api-url";
import { PolPickRate } from "../../types/rates/rate";
import { Symbols } from "../../types/symbols.enum";
import { request } from "../utils/request";
import { userIdHeaderRequest } from "../utils/user-id-header-request";

export const ratesHistory = (): Promise<PolPickRate[] | null> =>
  request(() =>
    fetch(
      `${API_URL}/rates/${Symbols.BTCUSDT}/history`,
      userIdHeaderRequest({
        method: "GET",
      })
    )
  );
