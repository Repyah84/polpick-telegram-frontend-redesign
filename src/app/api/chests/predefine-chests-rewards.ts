import { API_URL } from "../../const/api-url";
import { ChestType } from "../../types/chest/chest-type";
import { ChestRewardsResponse } from "../../types/chest/get-chest-rewards-response";
import { request } from "../utils/request";
import { userIdHeaderRequest } from "../utils/user-id-header-request";

export const predefineChestRewards = (
  type: ChestType
): Promise<ChestRewardsResponse[] | null> =>
  request(() =>
    fetch(
      `${API_URL}/chests/${type}/predefine-rewards`,
      userIdHeaderRequest({
        method: "GET",
      })
    )
  );
