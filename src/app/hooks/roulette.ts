import { useEffect, useState } from "react";
import { openPredefinedChest } from "../api/chests/open-predefined-chest";
import { ChestType } from "../types/chest/chest-type";
import {
  ChestRewardResponse,
  ChestRewardsResponse,
} from "../types/chest/get-chest-rewards-response";
import { predefineChestRewards } from "../api/chests/predefine-chests-rewards";

export const useRoulette = (chestType: ChestType) => {
  const [pending, setPending] = useState(false);
  const [chestRewards, setChestRewards] = useState<ChestRewardsResponse[]>([]);
  const [chestReward, setChestReward] = useState<ChestRewardResponse | null>(
    null
  );

  useEffect(() => {
    void predefineChestRewards(chestType).then((data) => {
      if (data === null) {
        return;
      }

      setChestRewards(data);
    });
  }, []);

  const onRoll = () => {
    if (pending) {
      return;
    }

    setPending(true);

    void openPredefinedChest(chestType)
      .then((data) => {
        if (data === null) {
          return;
        }

        setChestReward(data);
      })
      .finally(() => {
        setPending(false);
      });
  };

  return {
    onRoll,
    pending,
    chestRewards,
    chestReward,
  };
};
