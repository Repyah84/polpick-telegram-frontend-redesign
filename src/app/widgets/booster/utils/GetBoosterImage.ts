import { multiplier5x } from "../../../layout/app-layout/AppImages";
import { CSSProperties } from "react";
import { PopupType } from "../../../contexts/popup";

import alien from "../../../../assets/img/webp/alien.webp";
import energy from "../../../../assets/img/webp/battery-up.webp";

import SlotIcon from "../../../../assets/img/svg/slot-icon.svg";

export interface BoosterMeta {
  readonly src: string;
  readonly style: CSSProperties;
}

const BOOSTER_META_DATA = new Map<PopupType, BoosterMeta>([
  [
    "autopilot",
    {
      src: alien,
      style: {
        position: "absolute",
        width: "76%",
        left: 6,
        top: 1,
      },
    },
  ],
  [
    "store-double-rewards",
    {
      src: energy,
      style: {
        position: "absolute",
        width: "120%",
        left: -4,
        top: -7,
      },
    },
  ],
  [
    "bets-history",
    {
      src: multiplier5x,
      style: {
        position: "absolute",
        width: "90%",
        left: 3,
        top: -10,
      },
    },
  ],
  [
    "lucky-spin",
    {
      src: SlotIcon,
      style: {
        position: "absolute",
        width: "90%",
        left: 3,
        top: -5,
      },
    },
  ],
]);

export const getBoosterImage = (value: PopupType) => {
  return BOOSTER_META_DATA.get(value);
};
