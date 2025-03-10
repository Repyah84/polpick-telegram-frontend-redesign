import { request } from "../utils/request";
import { userIdHeaderRequest } from "../utils/user-id-header-request";

import { API_URL } from "../../const/api-url";
import { WithdrawConfig } from "../../types/withdraw/withdraw-config";

export const getWithdrawConfig = (): Promise<WithdrawConfig | null> =>
  request(() =>
    fetch(
      `${API_URL}/withdraw`,
      userIdHeaderRequest({
        method: "GET",
      })
    )
  );
