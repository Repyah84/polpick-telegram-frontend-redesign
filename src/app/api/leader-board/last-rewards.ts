import { API_URL } from "../../const/api-url";
import { PolPickLeaderBardLastRewards } from "../../types/leader-boards/last-rewards";
import { PolPickLeaderBoardType } from "../../types/leader-boards/type";
import { request } from "../utils/request";
import { userIdHeaderRequest } from "../utils/user-id-header-request";

export const leaderBoardLastRewards = (
  leaderBoardType: PolPickLeaderBoardType
): Promise<PolPickLeaderBardLastRewards | null> =>
  request(() =>
    fetch(
      `${API_URL}/leader-board/last-rewards/${leaderBoardType}`,
      userIdHeaderRequest({
        method: "GET",
      })
    )
  );
