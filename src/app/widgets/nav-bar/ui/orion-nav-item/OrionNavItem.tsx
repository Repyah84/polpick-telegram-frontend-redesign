import { AnchorHTMLAttributes, DetailedHTMLProps, ReactNode } from "react";
import { OrionContainer } from "../orion-container/OrionContainer";
import { NavBarItemOrion } from "../orion/Orion";
import { mergeClassNames } from "../../../../libs/spinner/utils";
import { NavItemColor } from "../center-element/NavBarCenterElementItems";

import style from "./OrionNavItem.module.scss";

interface Props
  extends DetailedHTMLProps<
    AnchorHTMLAttributes<HTMLAnchorElement>,
    HTMLAnchorElement
  > {
  readonly title: string;
  readonly image: ReactNode;
  readonly orionColor: NavItemColor;
  readonly isActive: boolean;
}

export const OrionNavItem = ({
  title,
  image,
  className,
  orionColor,
  href,
  isActive,
  ...props
}: Props) => {
  return (
    <a
      href={href}
      is-active={isActive.toString()}
      className={mergeClassNames(style.orionNavItem, className)}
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
