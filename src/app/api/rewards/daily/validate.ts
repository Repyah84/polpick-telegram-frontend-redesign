import { API_URL } from "../../../const/api-url";
import { PolPickRewardDaily } from "../../../types/rewards/reward-daily";
import { request } from "../../utils/request";
import { userIdHeaderRequest } from "../../utils/user-id-header-request";

export const rewardsDailyValidation = (): Promise<PolPickRewardDaily | null> =>
  request(() =>
    fetch(
      `${API_URL}/rewards/daily/validate`,
      userIdHeaderRequest({ method: "GET" })
    )
  );
