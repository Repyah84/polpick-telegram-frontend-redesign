import { PolPickLink } from "../../../../types/link";
import { PolPickPages } from "../../../../types/pages.enum";

import chest from "../../../../../assets/img/webp/chest-common.webp";
import coin from "../../../../../assets/img/webp/coin.webp";
import rocket from "../../../../../assets/img/webp/rocket.webp";
import planet from "../../../../../assets/img/webp/store-icon.webp";

export const NAVIGATION: PolPickLink[] = [
  {
    link: `/${PolPickPages.CHESTS}`,
    title: "CHESTS",
    image: (
      <img
        style={{
          position: "absolute",
          width: "62%",
          top: "30%",
          left: "17%",
        }}
        src={chest}
      />
    ),
  },
  {
    link: `/${PolPickPages.EARN}`,
    title: "EARN",
    image: (
      <img
        style={{
          position: "absolute",
          width: "70%",
          top: "-8%",
          left: "22%",
        }}
        src={coin}
      />
    ),
  },
  {
    link: `/${PolPickPages.BUILD}`,
    title: "BUILD",
    image: (
      <img
        style={{
          position: "absolute",
          width: "64%",
          top: "34%",
          left: "18%",
        }}
        src={rocket}
      />
    ),
  },
  {
    link: `/${PolPickPages.STORE}`,
    title: "STORE",
    image: (
      <img
        style={{
          position: "absolute",
          width: "50%",
          top: "16%",
          left: "26%",
        }}
        src={planet}
      />
    ),
  },
];
