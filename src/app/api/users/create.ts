import { API_URL } from "../../const/api-url";
import { PolPickUser } from "../../types/user/user";
import { headerRequest } from "../utils/base-header-request";
import { request } from "../utils/request";

export const userCreate = async (
  body: PolPickUser
): Promise<PolPickUser | null> =>
  request(() =>
    fetch(
      `${API_URL}/users`,
      headerRequest({
        method: "POST",
        body: JSON.stringify(body),
      })
    )
  );
