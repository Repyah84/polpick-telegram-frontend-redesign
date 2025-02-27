import { PolPickLink } from "../../../../types/link";
import { PolPickPages } from "../../../../types/pages.enum";

import predictIcon from "../../../../../assets/img/svg/predict-icon.svg";
import spin from "../../../../../assets/img/svg/slot-icon.svg";

type NavItem = PolPickLink & { readonly orionColor: NavItemColor };

export type NavItemColor = "orange" | "blue";

export const NAVIGATION: NavItem[] = [
  {
    link: `/${PolPickPages.PREDICT}`,
    title: "PREDICT",
    orionColor: "blue",
    image: (
      <img
        style={{
          position: "absolute",
          width: "65%",
          top: "-36%",
          left: "18%",
        }}
        src={predictIcon}
      />
    ),
  },
  {
    link: PolPickPages.SPIN,
    title: "SPIN",
    orionColor: "orange",
    image: (
      <img
        style={{
          position: "absolute",
          width: "50%",
          top: "-20%",
          left: "26%",
        }}
        src={spin}
      />
    ),
  },
];
