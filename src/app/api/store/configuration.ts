import { API_URL } from "../../const/api-url";
import { PolPickStoreResponse } from "../../types/store/response";
import { request } from "../utils/request";
import { userIdHeaderRequest } from "../utils/user-id-header-request";

export const storeItems = (): Promise<PolPickStoreResponse | null> =>
  request(() =>
    fetch(
      `${API_URL}/store/configuration`,
      userIdHeaderRequest({ method: "GET" })
    )
  );
