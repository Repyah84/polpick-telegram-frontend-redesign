import { useEffect, useState } from "react";

import { rewardsDailyValidation } from "../api/rewards/daily/validate";

import { PolpickRewards } from "../types/rewards/rewards";

export const useRewards = () => {
  const [rewards, setRewards] = useState<PolpickRewards | null>(null);

  useEffect(() => {
    void rewardsDailyValidation().then((response) => {
      updateState(response);
    });
  }, []);

  const updateState = (value: PolpickRewards | null) => {
    setRewards(value);
  };

  // TODO: not use
  const rewardsRevalidate = async () =>
    rewardsDailyValidation().then((response) => {
      updateState(response);

      return response;
    });

  return { rewards, rewardsRevalidate };
};
