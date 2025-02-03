import { API_URL } from "../../const/api-url";
import { PolpickStorePurchase } from "../../types/store/purchase";
import { PolpickPurchaseCategory } from "../../types/store/purchase-category";
import { request } from "../utils/request";
import { userIdHeaderRequest } from "../utils/user-id-header-request";

export const storeGetItems = (
  category: PolpickPurchaseCategory
): Promise<PolpickStorePurchase[] | null> =>
  request(() =>
    fetch(
      `${API_URL}/store/${category}`,
      userIdHeaderRequest({ method: "GET" })
    )
  );
