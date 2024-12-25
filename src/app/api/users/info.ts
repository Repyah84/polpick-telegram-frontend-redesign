import { API_URL } from "../../const/api-url";
import { PolPickUserInfo } from "../../types/user/user-info";
import { request } from "../utils/request";
import { userIdHeaderRequest } from "../utils/user-id-header-request";

export const getUserInfo = (): Promise<PolPickUserInfo | null> =>
  request(() =>
    fetch(`${API_URL}/users/info`, userIdHeaderRequest({ method: "GET" }))
  );
