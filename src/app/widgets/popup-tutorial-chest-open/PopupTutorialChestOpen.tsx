import { useMemo } from "react";
import { useTutorial } from "../../hooks/tutorial";
import { ChestOpen } from "../chest-open/ChestOpen";
import { CHEST_REWARDS } from "./Rewards";

interface Props {
  readonly close: () => void;
}

export const PopupTutorialChestOpen = ({ close }: Props) => {
  const { userData, updateState } = useTutorial();

  const rewards = useMemo(() => {
    if (userData === null) {
      return null;
    }

    const rewardAmount = userData.completedTutorialReward;

    CHEST_REWARDS[CHEST_REWARDS.length - 1].data[0].amount = rewardAmount;

    return CHEST_REWARDS;
  }, [userData]);

  const rouletteStop = () => {
    updateState(9);

    close();
  };

  return (
    rewards !== null && (
      <ChestOpen
        chestType="LegendaryChest"
        chestRewards={rewards}
        chestRewardIndex={rewards.length - 1}
        chestImage="https://polpick-stories.s3.eu-north-1.amazonaws.com/wg15xxslffszgz3nxir3s6ue-starlight-chest.png"
        rouletteStop={rouletteStop}
      />
    )
  );
};
