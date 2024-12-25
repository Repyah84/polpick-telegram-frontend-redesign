import { API_URL } from "../../../const/api-url";
import { PolPikReferralsStepInfo } from "../../../types/referrals/step";
import { request } from "../../utils/request";
import { userIdHeaderRequest } from "../../utils/user-id-header-request";

export const referralsStepInfo = (): Promise<PolPikReferralsStepInfo | null> =>
  request(() =>
    fetch(
      `${API_URL}/referrals/step/info`,
      userIdHeaderRequest({ method: "GET" })
    )
  );
