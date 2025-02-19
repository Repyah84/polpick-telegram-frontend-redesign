import { DetailedHTMLProps, HTMLAttributes } from "react";
import { mergeClassNames } from "../../libs/spinner/utils";
import { useLocation } from "react-router-dom";
import { PolPickPages } from "../../types/pages.enum";

import style from "./BgDark.module.scss";

type Props = DetailedHTMLProps<HTMLAttributes<HTMLDivElement>, HTMLDivElement>;

export const BgDarkWidget = ({ className, ...props }: Props) => {
  const { pathname } = useLocation();

  const isShow =
    pathname === `/${PolPickPages.BUILD}/${PolPickPages.BUILD_UPGRADE}` ||
    pathname === `/${PolPickPages.BUILD}`;

  return (
    <div
      is-show={isShow.toString()}
      className={mergeClassNames(style.bgDark, className)}
      {...props}
    />
  );
};
