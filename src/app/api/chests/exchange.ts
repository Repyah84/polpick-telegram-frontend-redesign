import { API_URL } from "../../const/api-url";
import { PolPickExchangeResponseData } from "../../types/exchange-response";
import { request } from "../utils/request";
import { userIdHeaderRequest } from "../utils/user-id-header-request";

export const chestsExchange = (
  commonChestsCount: number
): Promise<PolPickExchangeResponseData | null> =>
  request(() =>
    fetch(
      `${API_URL}/chests/exchange`,
      userIdHeaderRequest({
        method: "POST",
        body: JSON.stringify({ commonChestsCount }),
      })
    )
  );
