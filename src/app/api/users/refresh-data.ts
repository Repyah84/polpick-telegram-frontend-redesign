import { API_URL } from "../../const/api-url";
import { request } from "../utils/request";
import { userIdHeaderRequest } from "../utils/user-id-header-request";

export const refreshData = (): Promise<void | null> =>
  request(() =>
    fetch(
      `${API_URL}/users/refresh-data`,
      userIdHeaderRequest({ method: "GET" })
    )
  );
