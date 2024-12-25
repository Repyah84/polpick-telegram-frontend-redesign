import { API_URL } from "../../const/api-url";
import { PolPickSlotMachineSpin } from "../../types/slot-machine/spin";
import { request } from "../utils/request";
import { userIdHeaderRequest } from "../utils/user-id-header-request";

export const slotMachineSpin = (): Promise<PolPickSlotMachineSpin | null> =>
  request(() =>
    fetch(
      `${API_URL}/slot-machine/spin`,
      userIdHeaderRequest({ method: "GET" })
    )
  );
