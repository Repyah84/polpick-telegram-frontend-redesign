import { API_URL } from "../../const/api-url";
import { PolPickReferralsLink } from "../../types/referrals/link";
import { PolPickReferralsProgram } from "../../types/referrals/program";
import { PolPickReferrals } from "../../types/referrals/referrals";
import { PolPickReferralsTotalInfo } from "../../types/referrals/total";
import { request } from "../utils/request";
import { userIdHeaderRequest } from "../utils/user-id-header-request";

export const getReferrals = (): Promise<PolPickReferrals | null> =>
  request(() =>
    fetch(`${API_URL}/referrals`, userIdHeaderRequest({ method: "GET" }))
  );
export const getReferralSystemInfo =
  (): Promise<PolPickReferralsProgram | null> =>
    request(() =>
      fetch(
        `${API_URL}/referrals/step/info`,
        userIdHeaderRequest({ method: "GET" })
      )
    );
export const getReferralLink = (): Promise<PolPickReferralsLink | null> =>
  request(() =>
    fetch(
      `${API_URL}/referrals/invitation/link`,
      userIdHeaderRequest({ method: "GET" })
    )
  );
export const getReferralsInfo = (): Promise<PolPickReferralsTotalInfo | null> =>
  request(() =>
    fetch(
      `${API_URL}/referrals/total/info`,
      userIdHeaderRequest({ method: "GET" })
    )
  );
