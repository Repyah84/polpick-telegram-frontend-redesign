import { API_URL } from "../../../const/api-url";
import { PolPickReferralsPrograms } from "../../../types/referrals/programs";
import { request } from "../../utils/request";
import { userIdHeaderRequest } from "../../utils/user-id-header-request";

export const referralsProgramInfo =
  async (): Promise<PolPickReferralsPrograms | null> =>
    request(() =>
      fetch(
        `${API_URL}/referrals/program/info`,
        userIdHeaderRequest({
          method: "GET",
        })
      )
    );
