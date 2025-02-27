import {
  DetailedHTMLProps,
  HTMLAttributes,
  useEffect,
  useRef,
  useState,
} from "react";
import { mergeClassNames } from "../../../../libs/spinner/utils";
import { BgNavContainer } from "../../../nav-bar/ui/bg-nav-container/BgNavContainer";
import { NAVIGATION } from "../../../nav-bar/ui/center-element/NavBarCenterElementItems";
import { OrionNavItem } from "../../../nav-bar/ui/orion-nav-item/OrionNavItem";
import { PolPickPages } from "../../../../types/pages.enum";

import style from "./TutorialFooterTopNavItems.module.scss";

const TIMER_CHANGE_ACTIVE_LINK = 1500;

type Props = DetailedHTMLProps<HTMLAttributes<HTMLDivElement>, HTMLDivElement>;

export const TutorialFooterNavItems = ({ className, ...props }: Props) => {
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const [activeLink, setActiveLink] = useState<
    `/${PolPickPages.PREDICT}` | PolPickPages.SPIN
  >(`/${PolPickPages.PREDICT}`);

  useEffect(() => {
    changeActiveLink();

    return () => {
      clearTimer();
    };
  }, []);

  const changeCurrenLink = () => {
    setActiveLink((state) => {
      return state === `/${PolPickPages.PREDICT}`
        ? PolPickPages.SPIN
        : `/${PolPickPages.PREDICT}`;
    });

    changeActiveLink();
  };

  const changeActiveLink = () => {
    clearTimer();

    timer.current = setTimeout(changeCurrenLink, TIMER_CHANGE_ACTIVE_LINK);
  };

  const clearTimer = () => {
    if (timer.current === null) {
      return;
    }

    clearTimeout(timer.current);

    timer.current = null;
  };

  const onNavItemClick = (
    e: React.MouseEvent<HTMLAnchorElement, MouseEvent>
  ) => {
    e.stopPropagation();
  };

  return (
    <div
      className={mergeClassNames(style.navBarCenterElement, className)}
      {...props}
    >
      <div className={style.bgLayout} />

      {NAVIGATION.map(({ link, orionColor }) => (
        <BgNavContainer
          key={link}
          isActive={activeLink === link}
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
            isActive={activeLink === link}
            className={style.navItem}
            orionColor={orionColor}
            onClick={onNavItemClick}
          />
        ))}
      </div>
    </div>
  );
};
