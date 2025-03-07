import { request } from "../utils/request";
import { userIdHeaderRequest } from "../utils/user-id-header-request";

import { WithdrawBody } from "../../types/withdraw/withdraw-body";
import { WithdrawResponse } from "../../types/withdraw/withdraw-response";

import { API_URL } from "../../const/api-url";

export const withdrawUsdt = (
  dto: WithdrawBody
): Promise<WithdrawResponse | null> =>
  request(() =>
    fetch(
      `${API_URL}/withdraw`,
      userIdHeaderRequest({
        method: "POST",
        body: JSON.stringify(dto),
      })
    )
  );
