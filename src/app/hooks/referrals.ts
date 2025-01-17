import { useEffect, useRef, useState } from "react";
import { PAGINATION_OFFSET } from "../const/pagination";
import { getReferrals } from "../api/referrals/referrals";
import { referralsInvitationLink } from "../api/referrals/invitation/link";
import { referralsStepInfo } from "../api/referrals/step/info";
import { referralsTotal } from "../api/referrals/total/info";
import { PolPickReferralsLink } from "../types/referrals/link";
import { PolPikReferralsStepInfo } from "../types/referrals/step";
import { PolPickReferralsTotalInfo } from "../types/referrals/total";
import { referralsProgramInfo } from "../api/referrals/program/info";
import { PolPickReferralsPrograms } from "../types/referrals/programs";
import { PaginationRequest } from "../types/pagination-request";
import { PolPickReferrals } from "../types/referrals/referrals";

export type FriendsPageResolve = [
  PolPickReferralsLink | null,
  PolPickReferralsTotalInfo | null,
  PolPikReferralsStepInfo | null,
  PolPickReferralsPrograms | null
];

const DEFAULT_REFERRALS = {
  items: [],
  total: 0,
};

export const useReferrals = () => {
  const startLoadingData = useRef<boolean>(false);

  const [friendsPageResolve, setFriendsPageResolve] =
    useState<FriendsPageResolve>([null, null, null, null]);

  const [referrals, setReferrals] =
    useState<PolPickReferrals>(DEFAULT_REFERRALS);

  const [index, setIndex] = useState(1);

  useEffect(() => {
    if (!startLoadingData.current) {
      startLoadingData.current = true;

      void getFriendsPageResolveData().then((response) => {
        setFriendsPageResolve(response);
      });

      void getReferralsData({ skip: 0, take: PAGINATION_OFFSET });
    }
  }, []);

  const getFriendsPageResolveData = async (): Promise<FriendsPageResolve> =>
    Promise.all([
      referralsInvitationLink(),
      referralsTotal(),
      referralsStepInfo(),
      referralsProgramInfo(),
    ]);

  const updateReferrals = async () => {
    const skip = PAGINATION_OFFSET * index;
    const take = PAGINATION_OFFSET;

    return getReferralsData({ skip, take });
  };

  const getReferralsData = (requestData: PaginationRequest) =>
    getReferrals(requestData).then((response) => {
      if (response) {
        setReferrals((state) => {
          if (state === null) {
            return state;
          }

          const mutate = [...(state.items || [])];

          return {
            items: [...mutate, ...response.items],
            total: response.total,
          };
        });

        setIndex((value) => value + 1);
      }

      return response;
    });

  return { referrals, friendsPageResolve, index, updateReferrals };
};
