import { multiplier5x } from "../../../layout/app-layout/AppImages";
import { CSSProperties } from "react";

import alien from "../../../../assets/img/webp/alien.webp";
import energy from "../../../../assets/img/webp/battery-up.webp";

export interface BoosterMeta {
  readonly src: string;
  readonly style: CSSProperties;
}

const BOOSTER_META_DATA = new Map<string, BoosterMeta>([
  [
    "rocket",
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
    "energy",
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
    "multiplier_x5",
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
]);

export const getBoosterImage = (value: string) => {
  return BOOSTER_META_DATA.get(value);
};
