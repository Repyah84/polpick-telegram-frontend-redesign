import { API_URL } from "../../../const/api-url";
import { request } from "../../utils/request";
import { userIdHeaderRequest } from "../../utils/user-id-header-request";

export const storeAutopilotCollectReward = (): Promise<unknown> =>
  request(() =>
    fetch(
      `${API_URL}/store/autopilot/collect-reward`,
      userIdHeaderRequest({ method: "POSt" })
    )
  );
