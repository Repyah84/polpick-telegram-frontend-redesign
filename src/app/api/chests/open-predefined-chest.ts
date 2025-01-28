import { API_URL } from "../../const/api-url";
import { ChestType } from "../../types/chest/chest-type";
import { ChestRewardResponse } from "../../types/chest/get-chest-rewards-response";
import { request } from "../utils/request";
import { userIdHeaderRequest } from "../utils/user-id-header-request";

export const openPredefinedChest = (
  type: ChestType
): Promise<ChestRewardResponse | null> =>
  request(() =>
    fetch(
      `${API_URL}/chests/${type}/open-predefined-chest`,
      userIdHeaderRequest({
        method: "POST",
      })
    )
  );
