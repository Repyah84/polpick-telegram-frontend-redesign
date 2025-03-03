import { DetailedHTMLProps, HTMLAttributes, useMemo } from "react";
import { useMainNavigation } from "../../../../hooks/navigate-with-transition";
import { NavItem } from "../nav-item/NavItem";
import { NavBarCenterElement } from "../center-element/NavBarCenterElement";
import { mergeClassNames } from "../../../../libs/spinner/utils";
import { useMatches } from "react-router-dom";
import { NAVIGATION } from "./NavItemsLinks";

import style from "./NavItems.module.scss";

export const NavItems = ({
  className,
  ...props
}: DetailedHTMLProps<HTMLAttributes<HTMLDivElement>, HTMLDivElement>) => {
  const { navigation } = useMainNavigation();

  const matches = useMatches();

  const pathState = useMemo(() => {
    for (const { link } of NAVIGATION) {
      if (matches.some(({ pathname }) => pathname === link)) {
        return link;
      }
    }

    return "[eq";
  }, [matches]);

  return (
    <div {...props} className={mergeClassNames(style.navItems, className)}>
      {NAVIGATION.map(({ link, title, image }) => (
        <NavItem
          key={link}
          href={link}
          linkTitle={title}
          linkImage={image}
          className={style.link}
          isActive={link === pathState}
          onClick={navigation(link)}
        />
      ))}

      <NavBarCenterElement className={style.elementCenterContainer} />
    </div>
  );
};
