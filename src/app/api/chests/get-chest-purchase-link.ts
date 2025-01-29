import { API_URL } from "../../const/api-url";
import { ChestType } from "../../types/chest/chest-type";
import { request } from "../utils/request";
import { userIdHeaderRequest } from "../utils/user-id-header-request";

export const getChestPurchaseLink = (
  type: ChestType
): Promise<{ link: string } | null> =>
  request(() =>
    fetch(
      `${API_URL}/chests/${type}/purchase-link`,
      userIdHeaderRequest({
        method: "POST",
      })
    )
  );
