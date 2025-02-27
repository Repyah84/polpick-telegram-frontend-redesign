import { DetailedHTMLProps, useMemo } from "react";
import { OrionNavItem } from "../orion-nav-item/OrionNavItem";
import { BgNavContainer } from "../bg-nav-container/BgNavContainer";
import { mergeClassNames } from "../../../../libs/spinner/utils";
import { NAVIGATION } from "./NavBarCenterElementItems";
import { useMatches } from "react-router-dom";
import { useMainNavigation } from "../../../../hooks/navigate-with-transition";

import style from "./NavBarCenterElement.module.scss";

export const NavBarCenterElement = ({
  className,
  ...props
}: DetailedHTMLProps<React.HTMLAttributes<HTMLDivElement>, HTMLDivElement>) => {
  const matches = useMatches();

  const { navigation } = useMainNavigation();

  const currentLink = useMemo(() => {
    for (const { link } of NAVIGATION) {
      if (link === matches[matches.length - 1].pathname) {
        return link;
      }
    }

    return "[eq";
  }, [matches]);

  return (
    <div
      {...props}
      className={mergeClassNames(style.navBarCenterElement, className)}
    >
      <div className={style.bgLayout} />

      {NAVIGATION.map(({ link, orionColor }) => (
        <BgNavContainer
          key={link}
          isActive={link === currentLink}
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
            isActive={link === currentLink}
            className={style.navItem}
            orionColor={orionColor}
            onClick={navigation(link)}
          />
        ))}
      </div>
    </div>
  );
};
