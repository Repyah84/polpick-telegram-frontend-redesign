import { API_URL } from "../../../const/api-url";
import { PolPickUser } from "../../../types/user/user";
import { request } from "../../utils/request";
import { userIdHeaderRequest } from "../../utils/user-id-header-request";

export const userTutorialMultiplayerComplete =
  (): Promise<PolPickUser | null> =>
    request(() =>
      fetch(
        `${API_URL}/users/multiplier-tutorial/complete`,
        userIdHeaderRequest({
          method: "POST",
        })
      )
    );
