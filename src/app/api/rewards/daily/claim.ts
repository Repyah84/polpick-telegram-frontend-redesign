import { API_URL } from "../../../const/api-url";
import { request } from "../../utils/request";
import { userIdHeaderRequest } from "../../utils/user-id-header-request";

export const rewardsDailyClaim = (): Promise<unknown | null> =>
  request(() =>
    fetch(
      `${API_URL}/rewards/daily/claim`,
      userIdHeaderRequest({ method: "POST" })
    )
  );
