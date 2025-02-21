import { DetailedHTMLProps } from "react";
import { PolPickLink } from "../../../../types/link";
import { PolPickPages } from "../../../../types/pages.enum";
import { OrionNavItem } from "../orion-nav-item/OrionNavItem";
import { BgNavContainer } from "../bg-nav-container/BgNavContainer";
import { mergeClassNames } from "../../../../libs/spinner/utils";

import predictIcon from "../../../../../assets/img/svg/predict-icon.svg";
import spin from "../../../../../assets/img/svg/slot-icon.svg";

import style from "./NavBarCenterElement.module.scss";

export type NavItemColor = "orange" | "blue";

type NavItem = PolPickLink & { readonly orionColor: NavItemColor };

const NAVIGATION: NavItem[] = [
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

export const NavBarCenterElement = ({
  className,
  ...props
}: DetailedHTMLProps<React.HTMLAttributes<HTMLDivElement>, HTMLDivElement>) => {
  return (
    <div
      {...props}
      className={mergeClassNames(style.navBarCenterElement, className)}
    >
      <div className={style.bgLayout} />

      {NAVIGATION.map(({ link, orionColor }) => (
        <BgNavContainer
          key={link}
          link={link}
          color={orionColor}
          className={style.layout}
        />
      ))}

      <div className={style.navItems}>
        {NAVIGATION.map(({ link, title, image, orionColor }) => (
          <OrionNavItem
            key={link}
            href={link}
            image={image}
            title={title}
            className={style.navItem}
            orionColor={orionColor}
          />
        ))}
      </div>
    </div>
  );
};
