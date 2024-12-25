import { API_URL } from "../../const/api-url";
import { PolPickLeaderBoardType } from "../../types/leader-boards/type";
import { request } from "../utils/request";
import { userIdHeaderRequest } from "../utils/user-id-header-request";

export const leaderBoardLastRewardClaim = (
  leaderBoardType: PolPickLeaderBoardType
): Promise<unknown | null> =>
  request(() =>
    fetch(
      `${API_URL}/leader-board/last-rewards/${leaderBoardType}/claim`,
      userIdHeaderRequest({
        method: "POST",
      })
    )
  );
