import { FC, useEffect, useRef, useState } from "react";

import { PopupBooster, PopupBoosterData } from "../popup-booster/PopupBooster";
import { PopupAutopilotProgress } from "./ui/Progress";
import { OrionComponent } from "../../components/orion/Orion";
import { ButtonBigComponent } from "../../components/button-big/ButtonBig";

import { useStore } from "../../hooks/store";

import alien from "../../../assets/img/webp/alien.webp";

import style from "./PopupAutopilot.module.scss";

export interface PopupAutopilotData extends PopupBoosterData {
  readonly currentValue: number;
  readonly maxValue: number;
  readonly canCollectReward: boolean;
  readonly activeTime: number;
  readonly getAutopilotStatus: () => void;
}

interface PopupAutopilotProps {
  readonly data: unknown;
  readonly onClose: () => void;
}

export const PopupAutopilot: FC<PopupAutopilotProps> = ({ data, onClose }) => {
  const {
    currentValue,
    maxValue,
    canCollectReward,
    activeTime,
    getAutopilotStatus,
    ...popupData
  } = data as PopupAutopilotData;
  const { autoPilotCollectReward } = useStore();
  const [farmedCoins, setFarmedCoins] = useState(currentValue);
  const farmPerSecond = (maxValue / activeTime) * 1000;
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const timerStart = () => {
    timer.current = setInterval(() => {
      if (farmedCoins >= maxValue) {
        clearTimer();
      } else {
        setFarmedCoins((prev) => prev + farmPerSecond);
      }
    }, 1000);
  };

  const clearTimer = () => {
    if (timer.current === null) {
      return;
    }

    clearTimeout(timer.current);

    timer.current = null;
  };

  useEffect(() => {
    if (farmedCoins >= maxValue) {
      clearTimer();
    }
  }, [farmedCoins]);

  useEffect(() => {
    timerStart();

    return () => {
      clearTimer();
    };
  }, []);

  const onCollect = async () => {
    await autoPilotCollectReward();
    getAutopilotStatus();
    onClose();
    setFarmedCoins(0);
  };

  return (
    <PopupBooster
      boosterImage={
        <div className={style.imageContainer}>
          <OrionComponent
            className={style.orion}
            orionColor="darkBlue"
            orionType="multi"
          />

          <img className={style.image} src={alien} alt="Alien" />
        </div>
      }
      boosterContent={
        <PopupAutopilotProgress
          className={style.content}
          currentValue={Number(farmedCoins.toFixed(0))}
          maxValue={maxValue}
        />
      }
      boosterAction={
        canCollectReward ? (
          <ButtonBigComponent
            onClick={onCollect}
            buttonColor="primary"
            buttonContent="collect"
          />
        ) : (
          <></>
        )
      }
      {...popupData}
    />
  );
};
