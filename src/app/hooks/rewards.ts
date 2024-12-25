import { rewardsDailyClaim } from "../api/rewards/daily/claim";
import { rewardsDailyValidation } from "../api/rewards/daily/validate";

export const useRewards = () => {
  const rewardsValidate = () => rewardsDailyValidation();

  const rewardsClaim = () => rewardsDailyClaim();

  return { rewardsValidate, rewardsClaim };
};
