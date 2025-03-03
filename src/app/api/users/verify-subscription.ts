import { API_URL } from "../../const/api-url";
import { request } from "../utils/request";
import { userIdHeaderRequest } from "../utils/user-id-header-request";

export const userVerifySubscription = (): Promise<{
  readonly isSubscribed: boolean;
} | null> =>
  request(() =>
    fetch(
      `${API_URL}/users/verify-subscription`,
      userIdHeaderRequest({ method: "GET" })
    )
  );
