import { API_URL } from "../../const/api-url";
import { PolPickLeaderBoardUpdateTime } from "../../types/leader-boards/time";
import { request } from "../utils/request";
import { userIdHeaderRequest } from "../utils/user-id-header-request";

export const leaderBoardUpdateTime =
  (): Promise<PolPickLeaderBoardUpdateTime | null> =>
    request(() =>
      fetch(
        `${API_URL}/leader-board/time`,
        userIdHeaderRequest({ method: "GET" })
      )
    );
