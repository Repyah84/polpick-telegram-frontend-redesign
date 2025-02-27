import { DetailedHTMLProps, HTMLAttributes } from "react";
import { useMount } from "../../../../hooks/mount";
import { mergeClassNames } from "../../../../libs/spinner/utils";
import { NavItemColor } from "../center-element/NavBarCenterElementItems";

import style from "./BgNavContainer.module.scss";

interface Props
  extends DetailedHTMLProps<HTMLAttributes<HTMLDivElement>, HTMLDivElement> {
  readonly color: NavItemColor;
  readonly isActive: boolean;
}

export const BgNavContainer = ({
  className,
  color,
  isActive,
  ...props
}: Props) => {
  const { state, animationEnd } = useMount(isActive);

  return (
    state && (
      <div
        {...props}
        onAnimationEnd={animationEnd}
        has-color={color}
        is-exist={isActive.toString()}
        className={mergeClassNames(style.bgNavContainer, className)}
      />
    )
  );
};
