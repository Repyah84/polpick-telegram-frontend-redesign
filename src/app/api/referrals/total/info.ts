import { API_URL } from "../../../const/api-url";
import { PolPickReferralsTotalInfo } from "../../../types/referrals/total";
import { request } from "../../utils/request";
import { userIdHeaderRequest } from "../../utils/user-id-header-request";

export const referralsTotal =
  async (): Promise<PolPickReferralsTotalInfo | null> =>
    request(() =>
      fetch(
        `${API_URL}/referrals/total/info`,
        userIdHeaderRequest({
          method: "GET",
        })
      )
    );
