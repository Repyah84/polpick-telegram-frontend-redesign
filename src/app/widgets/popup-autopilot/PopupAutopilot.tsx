import { useEffect, useRef, useState } from "react";
import { PopupBooster, PopupBoosterData } from "../popup-booster/PopupBooster";
import { PopupAutopilotProgress } from "./ui/Progress";
import { OrionComponent } from "../../components/orion/Orion";
import { ButtonBigComponent } from "../../components/button-big/ButtonBig";

import alien from "../../../assets/img/webp/alien.webp";

import style from "./PopupAutopilot.module.scss";

export interface PopupAutopilotData extends PopupBoosterData {
  readonly currentValue: number;
  readonly maxValue: number;
  readonly canCollectReward: boolean;
  readonly activeTime: number;
}

interface PopupAutopilotProps {
  readonly data: unknown;
  readonly action: (value?: unknown) => Promise<void>;
  readonly onClose: () => void;
}

export const PopupAutopilot = ({
  data,
  action,
  onClose,
}: PopupAutopilotProps) => {
  const { currentValue, maxValue, canCollectReward, activeTime, ...popupData } =
    data as PopupAutopilotData;
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const [farmedCoins, setFarmedCoins] = useState(currentValue);

  const farmPerSecond = (maxValue / activeTime) * 1000;

  const timerStart = () => {
    clearTimer();

    timer.current = setTimeout(() => {
      setFarmedCoins((prev) => prev + farmPerSecond);

      if (farmedCoins < maxValue) {
        timerStart();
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
    timerStart();

    return () => {
      clearTimer();
    };
  }, []);

  const onCollect = () => {
    if (canCollectReward) {
      return;
    }

    action().finally(() => {
      setFarmedCoins(0);

      onClose();
    });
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
        <ButtonBigComponent
          disabled={!canCollectReward}
          onClick={onCollect}
          buttonColor="primary"
          buttonContent="collect"
        />
      }
      {...popupData}
    />
  );
};
