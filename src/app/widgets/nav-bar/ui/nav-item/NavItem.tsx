import {
  AnchorHTMLAttributes,
  DetailedHTMLProps,
  ReactNode,
  useMemo,
} from "react";
import { useMatches } from "react-router-dom";
import { mergeClassNames } from "../../../../libs/spinner/utils";

import style from "./NavItem.module.scss";

type Props = DetailedHTMLProps<
  AnchorHTMLAttributes<HTMLAnchorElement>,
  HTMLAnchorElement
> & {
  readonly linkImage: ReactNode;
  readonly linkTitle: string;
};

export const NavItem = ({
  linkTitle,
  linkImage,
  className,
  href,
  ...props
}: Props) => {
  const matches = useMatches();

  const pathState = useMemo(
    () => matches.some(({ pathname }) => pathname === href),
    [href, matches]
  );

  return (
    <a
      {...props}
      href={href}
      className={mergeClassNames(style.navItem, className)}
    >
      <div is-active={pathState.toString()} className={style.layout} />

      <div className={style.imageContainer}>{linkImage}</div>

      <div className={style.content}>
        <span>{linkTitle}</span>
      </div>
    </a>
  );
};
