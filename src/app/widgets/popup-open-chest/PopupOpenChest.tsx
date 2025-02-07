import { useEffect, useState } from "react";
import { useRoulette } from "../../hooks/roulette";
import { ChestType } from "../../types/chest/chest-type";
import { ChestContains } from "../chest-contains/ChestContains";
import { HorizontalRoulette } from "../horizontal-roulette/HorizontalRoulette";
import { useChestInfo } from "../../hooks/chestInfo";
import { useLocation, useNavigate } from "react-router-dom";
import { ChestRewardInfo } from "../../types/chest/chest-reward-info";

import style from "./PopupOpenChest.module.scss";

export interface PopupChestOpenData {
  readonly chestType: ChestType;
}

type Props = {
  readonly data: unknown;
  readonly action: () => Promise<void>;
  readonly close: () => void;
};

export const PopupOpenChest = ({ data, action }: Props) => {
  const [popupData] = useState(data as PopupChestOpenData);

  const navigate = useNavigate();

  const { pathname } = useLocation();
  const { chestRewards, chestReward, onRoll } = useRoulette(
    popupData.chestType
  );
  const { imageUrl } = useChestInfo(popupData.chestType);

  useEffect(() => {
    if (chestRewards.length > 0) {
      onRoll();
    }
  }, [chestRewards]);

  const rouletteStop = () => {
    if (chestReward !== null) {
      const chestRewardInfo: ChestRewardInfo = {
        rewards: chestReward.reward.data,
        openUrl: chestReward.reward.openUrl,
        chestType: popupData.chestType,
      };

      navigate(pathname, { state: chestRewardInfo });
    }

    action();

    close();
  };

  return (
    <div className={style.popupOpenChest}>
      <div className={style.container}>
        <div className={style.chestContainsContainer}>
          <ChestContains
            type={popupData.chestType}
            className={style.chestContains}
            imageUrl={imageUrl}
          />
        </div>

        <p className={style.description}>
          Lorem ipsum dolor sit amet consectetur. Amet enim nullam vitae gravida
          dui aliquam. Quam quis sed quam magna gravida.
        </p>
      </div>

      <div className={style.horizontalRoulette}>
        <HorizontalRoulette
          chestRewards={chestRewards}
          chestRewardIndex={chestReward?.index}
          rouletteStop={rouletteStop}
        />
      </div>
    </div>
  );
};
