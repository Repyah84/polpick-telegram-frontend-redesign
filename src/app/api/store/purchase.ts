import { API_URL } from "../../const/api-url";
import { PolPickStoreItemType } from "../../types/store/item-type";
import { PolPickStorePurchaseResponse } from "../../types/store/purchase-response";
import { request } from "../utils/request";
import { userIdHeaderRequest } from "../utils/user-id-header-request";

export const storePurchase = (
  type: PolPickStoreItemType
): Promise<PolPickStorePurchaseResponse | null> =>
  request(() =>
    fetch(
      `${API_URL}/store/purchase`,
      userIdHeaderRequest({ method: "POST", body: JSON.stringify({ type }) })
    )
  );
