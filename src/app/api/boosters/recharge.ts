import { API_URL } from "../../const/api-url";
import { request } from "../utils/request";
import { userIdHeaderRequest } from "../utils/user-id-header-request";

export const boosterRecharge = (): Promise<{
  readonly success: boolean;
} | null> =>
  request(() =>
    fetch(
      `${API_URL}/boosters/recharge`,
      userIdHeaderRequest({ method: "POST" })
    )
  );
