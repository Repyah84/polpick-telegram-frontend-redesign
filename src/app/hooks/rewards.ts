import { useEffect, useState } from "react";
import { rewardsDailyClaim } from "../api/rewards/daily/claim";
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

  const rewardsRevalidate = async () =>
    rewardsDailyValidation().then((response) => {
      updateState(response);

      return response;
    });

  const rewardsClaim = () => rewardsDailyClaim();

  return { rewards, rewardsRevalidate, rewardsClaim };
};
