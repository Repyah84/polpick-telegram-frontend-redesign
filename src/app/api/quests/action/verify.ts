import { API_URL } from "../../../const/api-url";
import { PolpickSuccessRequest } from "../../../types/success-request";
import { request } from "../../utils/request";
import { userIdHeaderRequest } from "../../utils/user-id-header-request";

export const getQuestActionVerify = (
  id: number
): Promise<PolpickSuccessRequest | null> =>
  request(() =>
    fetch(
      `${API_URL}/quests/${id}/action/verify`,
      userIdHeaderRequest({
        method: "GET",
      })
    )
  );
