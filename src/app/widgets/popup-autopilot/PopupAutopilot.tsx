import { PopupBooster, PopupBoosterData } from "../popup-booster/PopupBooster";
import { PopupAutopilotProgress } from "./ui/Progress";
import { OrionComponent } from "../../components/orion/Orion";

import alien from "../../../assets/img/webp/alien.webp";

import style from "./PopupAutopilot.module.scss";

export interface PopupAutopilotData extends PopupBoosterData {
  readonly currentValue: number;
  readonly maxValue: number;
}

interface Props {
  readonly data: unknown;
}

export const PopupAutopilot = ({ data }: Props) => {
  const { currentValue, maxValue, ...popupData } = data as PopupAutopilotData;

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
          currentValue={currentValue}
          maxValue={maxValue}
        />
      }
      {...popupData}
    />
  );
};
