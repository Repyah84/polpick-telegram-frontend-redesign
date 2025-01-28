import { useEffect, useState } from "react";
import { rewardsDailyClaim } from "../api/rewards/daily/claim";
import { rewardsDailyValidation } from "../api/rewards/daily/validate";
import { PolpickRewards } from "../types/rewards/rewards";

import image from "../../assets/img/webp/rewards.webp?inline";

export const useRewards = () => {
  const [rewards, setRewards] = useState<PolpickRewards | null>(null);

  useEffect(() => {
    if (MOCK_DATA.isClaimedToday) {
      return;
    }

    setRewards(MOCK_DATA);
  }, []);

  const rewardsValidate = () => rewardsDailyValidation();

  const rewardsClaim = () => rewardsDailyClaim();

  return { rewards, rewardsValidate, rewardsClaim };
};

const MOCK_DATA: PolpickRewards = {
  isClaimedToday: false,
  dailyRewards: [
    {
      day: 1,
      isClaimed: true,
      imageUrl: image,
      rewards: [{ type: "commonChest", amount: 1 }],
    },
    {
      day: 2,
      isClaimed: true,
      imageUrl: image,
      rewards: [{ type: "coins", amount: 500 }],
    },
    {
      day: 3,
      isClaimed: true,
      imageUrl: image,
      rewards: [
        { type: "energy", amount: 1 },
        { type: "coins", amount: 500 },
      ],
    },
    {
      day: 4,
      isClaimed: false,
      imageUrl: image,
      rewards: [
        { type: "energy", amount: 1000 },
        { type: "coins", amount: 500 },
      ],
    },
    {
      day: 5,
      isClaimed: false,
      imageUrl: image,
      rewards: [
        { type: "energy", amount: 1000 },
        { type: "commonChest", amount: 2 },
      ],
    },
    {
      day: 6,
      isClaimed: false,
      imageUrl: image,
      rewards: [
        { type: "energy", amount: 1000 },
        { type: "coins", amount: 2000 },
      ],
    },
    {
      day: 7,
      isClaimed: false,
      imageUrl: image,
      rewards: [
        { type: "commonChest", amount: 2 },
        { type: "energy", amount: 2 },
      ],
    },
  ],
};
