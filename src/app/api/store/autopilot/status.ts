import { API_URL } from "../../../const/api-url";
import { PolPickStoreAutoPilotStatus } from "../../../types/store/auto-pilot-status";
import { request } from "../../utils/request";
import { userIdHeaderRequest } from "../../utils/user-id-header-request";

export const storeAutopilotStatus =
  (): Promise<PolPickStoreAutoPilotStatus | null> =>
    request(() =>
      fetch(
        `${API_URL}/store/autopilot/status`,
        userIdHeaderRequest({ method: "POST" })
      )
    );
