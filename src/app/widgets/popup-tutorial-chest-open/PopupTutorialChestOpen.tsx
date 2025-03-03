import { useTutorial } from "../../hooks/tutorial";
import { ChestOpen } from "../chest-open/ChestOpen";
import { CHEST_REWARDS } from "./Rewards";

interface Props {
  readonly close: () => void;
}

export const PopupTutorialChestOpen = ({ close }: Props) => {
  const { updateState } = useTutorial();

  const rouletteStop = () => {
    updateState(9);

    close();
  };

  return (
    <ChestOpen
      chestType="LegendaryChest"
      chestRewards={CHEST_REWARDS}
      chestRewardIndex={19}
      chestImage="https://polpick-stories.s3.eu-north-1.amazonaws.com/wg15xxslffszgz3nxir3s6ue-starlight-chest.png"
      rouletteStop={rouletteStop}
    />
  );
};
