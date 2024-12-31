import { DetailedHTMLProps, ReactNode } from "react";
import { NavItemColor } from "../center-element/NavBarCenterElement";
import { useMatch } from "react-router-dom";
import { useNavigateWithTransition } from "../../../../hooks/navigate-with-transition";
import { OrionContainer } from "../orion-container/OrionContainer";
import { NavBarItemOrion } from "../orion/Orion";

import style from "./OrionNavItem.module.scss";

interface Props
  extends DetailedHTMLProps<
    React.AnchorHTMLAttributes<HTMLAnchorElement>,
    HTMLAnchorElement
  > {
  readonly title: string;
  readonly image: ReactNode;
  readonly orionColor: NavItemColor;
}

export const OrionNavItem = ({
  title,
  image,
  className,
  orionColor,
  href,
  ...props
}: Props) => {
  const pathState = useMatch(href as string);

  const { navigationWithTransition } = useNavigateWithTransition();

  const isActive = pathState !== null;

  return (
    <a
      href={href}
      is-active={isActive.toString()}
      className={`${style.orionNavItem} ${className}`}
      onClick={navigationWithTransition(href as string)}
      {...props}
    >
      <OrionContainer
        isOrion={isActive}
        orion={<NavBarItemOrion className={style.orion} color={orionColor} />}
      />

      <div className={style.imageContainer}>{image}</div>

      <div
        is-active={isActive.toString()}
        text-color={orionColor}
        className={style.content}
      >
        <span>{title}</span>
      </div>
    </a>
  );
};
