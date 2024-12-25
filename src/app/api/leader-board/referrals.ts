import { API_URL } from "../../const/api-url";
import { PolPickLeaderBoardResponseData } from "../../types/leader-boards/response";
import { request } from "../utils/request";
import { userIdHeaderRequest } from "../utils/user-id-header-request";

export const leaderBoardReferrals =
  (): Promise<PolPickLeaderBoardResponseData | null> =>
    request(() =>
      fetch(
        `${API_URL}/leader-board/referrals`,
        userIdHeaderRequest({ method: "GET" })
      )
    );
