import { DetailedHTMLProps, ReactNode } from "react";
import { PolPickLink } from "../../../../types/link";
import { PolPickPages } from "../../../../types/pages.enum";
import { useNavigateWithTransition } from "../../../../hooks/navigate-with-transition";
import { NavBarItemOrion } from "../orion/Orion";
import { useMount } from "../../../../hooks/mount";

import predictIcon from "../../../../../assets/img/svg/metric.svg";
import spin from "../../../../../assets/img/svg/lightning-big.svg";

import style from "./NavBarCenterElement.module.scss";

const NAVIGATION: PolPickLink[] = [
  {
    link: `/${PolPickPages.PREDICT}`,
    title: "PREDICT",
    image: (
      <img
        style={{
          position: "absolute",
          width: "70%",
          top: "-28%",
          left: "15%",
        }}
        src={predictIcon}
      />
    ),
  },
  {
    link: PolPickPages.SPIN,
    title: "SPIN",
    image: (
      <img
        style={{
          position: "absolute",
          width: "70%",
          top: "-30%",
          left: "16%",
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
  const { location, navigationWithTransition } = useNavigateWithTransition();

  return (
    <div {...props} className={`${style.navBarCenterElement} ${className}`}>
      <div className={style.layout} router-state={location.pathname} />

      <div className={style.navItems}>
        {NAVIGATION.map(({ link, title, image }, index) => (
          <a
            href={link}
            is-active={(location.pathname === link).toString()}
            key={link}
            className={style.navItem}
            onClick={navigationWithTransition(link)}
          >
            <OrionContainer
              isOrion={
                location.pathname === `/${PolPickPages.PREDICT}` && index === 0
              }
              orion={<NavBarItemOrion className={style.orion} color="blue" />}
            />

            <OrionContainer
              isOrion={location.pathname === PolPickPages.SPIN && index === 1}
              orion={<NavBarItemOrion className={style.orion} color="orange" />}
            />

            <div className={style.imageContainer}>{image}</div>

            <div
              is-active={(location.pathname === link).toString()}
              router-state={link}
              className={style.content}
            >
              <span>{title}</span>
            </div>
          </a>
        ))}
      </div>
    </div>
  );
};

const OrionContainer = ({
  isOrion,
  orion,
}: {
  isOrion: boolean;
  orion: ReactNode;
}) => {
  const { state, animationEnd } = useMount(isOrion);

  return (
    state && (
      <div
        onAnimationEnd={animationEnd}
        is-orion={isOrion.toString()}
        router-state={location.pathname}
        className={style.orionContainer}
      >
        {orion}
      </div>
    )
  );
};
