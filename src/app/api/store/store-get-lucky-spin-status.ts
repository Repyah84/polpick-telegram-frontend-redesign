import { API_URL } from "../../const/api-url";
import { LuckySpinStatus } from "../../types/store/lucky-spin-status";
import { request } from "../utils/request";
import { userIdHeaderRequest } from "../utils/user-id-header-request";

export const storeGetLuckySpinStatus = (): Promise<LuckySpinStatus | null> =>
  request(() =>
    fetch(
      `${API_URL}/store/lucky-spin/status`,
      userIdHeaderRequest({ method: "GET" })
    )
  );
