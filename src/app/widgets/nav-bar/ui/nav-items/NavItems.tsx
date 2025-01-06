import { DetailedHTMLProps, HTMLAttributes } from "react";
import { PolPickLink } from "../../../../types/link";
import { PolPickPages } from "../../../../types/pages.enum";
import { useNavigateWithTransition } from "../../../../hooks/navigate-with-transition";
import { NavItem } from "../nav-item/NavItem";
import { NavBarCenterElement } from "../center-element/NavBarCenterElement";
import { mergeClassNames } from "../../../../libs/spinner/utils";

import chest from "../../../../../assets/img/webp/chest-common.webp";
import coin from "../../../../../assets/img/webp/coin.webp";
import rocket from "../../../../../assets/img/webp/rocket.webp";
import planet from "../../../../../assets/img/webp/planet.png";

import style from "./NavItems.module.scss";

const NAVIGATION: PolPickLink[] = [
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
          width: "56%",
          top: "8%",
          left: "22%",
        }}
        src={planet}
      />
    ),
  },
];

export const NavItems = ({
  className,
  ...props
}: DetailedHTMLProps<HTMLAttributes<HTMLDivElement>, HTMLDivElement>) => {
  const { navigationWithTransition } = useNavigateWithTransition();

  return (
    <div {...props} className={mergeClassNames(style.navItems, className)}>
      {NAVIGATION.map(({ link, title, image }) => (
        <NavItem
          key={link}
          href={link}
          linkTitle={title}
          linkImage={image}
          className={style.link}
          onClick={navigationWithTransition(link)}
        />
      ))}

      <NavBarCenterElement className={style.elementCenterContainer} />
    </div>
  );
};
