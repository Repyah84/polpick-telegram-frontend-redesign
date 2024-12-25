import { useState } from "react";
import { PAGINATION_OFFSET } from "../const/pagination";
import { getReferrals } from "../api/referrals/referrals";
import { PolPickReferral } from "../types/referrals/referral";
import { PolPickReferrals } from "../types/referrals/referrals";

export const useReferrals = (referralsData: PolPickReferrals) => {
  const [referrals, setReferrals] = useState<PolPickReferral[]>(
    referralsData.items
  );

  const [index, setIndex] = useState(1);

  const updateReferrals = async () => {
    const skip = PAGINATION_OFFSET * index;
    const take = PAGINATION_OFFSET;

    return getReferrals({ skip, take }).then((response) => {
      if (response) {
        setReferrals((state) => [...state, ...response.items]);

        setIndex((value) => value + 1);
      }

      return response;
    });
  };

  return { referrals, total: referralsData.total, index, updateReferrals };
};
