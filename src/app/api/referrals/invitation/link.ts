import { API_URL } from "../../../const/api-url";
import { PolPickReferralsLink } from "../../../types/referrals/link";
import { request } from "../../utils/request";
import { userIdHeaderRequest } from "../../utils/user-id-header-request";

export const referralsInvitationLink =
  async (): Promise<PolPickReferralsLink | null> =>
    request(() =>
      fetch(
        `${API_URL}/referrals/invitation/link`,
        userIdHeaderRequest({ method: "GET" })
      )
    );
