import { API_URL } from "../../../const/api-url";
import { PolpickRewards } from "../../../types/rewards/rewards";
import { request } from "../../utils/request";
import { userIdHeaderRequest } from "../../utils/user-id-header-request";

export const rewardsDailyValidation = (): Promise<PolpickRewards | null> =>
  request(() =>
    fetch(
      `${API_URL}/rewards/daily/validate`,
      userIdHeaderRequest({ method: "POST" })
    )
  );
