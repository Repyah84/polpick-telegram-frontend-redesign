import { AnchorHTMLAttributes, ReactNode } from "react";
import { PolPickLink } from "../../../../types/link";

import style from "./NavItem.module.scss";

type Props = AnchorHTMLAttributes<HTMLAnchorElement> &
  PolPickLink & {
    readonly isActive: boolean;
    readonly image: ReactNode;
  };

export const NavItem = ({
  link,
  title,
  image,
  className,
  isActive,
  ...props
}: Props) => {
  return (
    <a {...props} href={link} className={`${style.navItem} ${className}`}>
      <div is-active={isActive.toString()} className={style.layout} />

      <div className={style.imageContainer}>{image}</div>

      <div className={style.content}>
        <span>{title}</span>
      </div>
    </a>
  );
};
