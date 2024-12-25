import { API_URL } from "../../const/api-url";
import { PaginationRequest } from "../../types/pagination-request";
import { PolPickReferral } from "../../types/referrals/referral";
import { PolPickReferrals } from "../../types/referrals/referrals";
import { request } from "../utils/request";
import { userIdHeaderRequest } from "../utils/user-id-header-request";

const getReferrals = async ({
  skip,
  take,
}: PaginationRequest): Promise<PolPickReferrals | null> =>
  request(() =>
    fetch(
      `${API_URL}/referrals?skip=${skip}&take=${take}`,
      userIdHeaderRequest({
        method: "GET",
      })
    )
  );

const getReferralById = async (
  referralId: number
): Promise<PolPickReferral | null> =>
  request(() =>
    fetch(
      `${API_URL}/referrals/${referralId}`,
      userIdHeaderRequest({
        method: "GET",
      })
    )
  );

export { getReferrals, getReferralById };
