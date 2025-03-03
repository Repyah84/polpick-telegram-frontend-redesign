import { AnchorHTMLAttributes, DetailedHTMLProps, ReactNode } from "react";
import { mergeClassNames } from "../../../../libs/spinner/utils";

import style from "./NavItem.module.scss";

type Props = DetailedHTMLProps<
  AnchorHTMLAttributes<HTMLAnchorElement>,
  HTMLAnchorElement
> & {
  readonly linkImage: ReactNode;
  readonly linkTitle: string;
  readonly isActive: boolean;
};

export const NavItem = ({
  linkTitle,
  linkImage,
  className,
  isActive,
  href,
  ...props
}: Props) => {
  return (
    <a
      {...props}
      href={href}
      className={mergeClassNames(style.navItem, className)}
    >
      <div is-active={isActive.toString()} className={style.layout} />

      <div className={style.imageContainer}>{linkImage}</div>

      <div className={style.content}>
        <span>{linkTitle}</span>
      </div>
    </a>
  );
};
