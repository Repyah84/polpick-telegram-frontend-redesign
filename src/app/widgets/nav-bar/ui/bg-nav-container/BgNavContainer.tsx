import { DetailedHTMLProps } from "react";
import { NavItemColor } from "../center-element/NavBarCenterElement";
import { useMatch } from "react-router-dom";
import { useMount } from "../../../../hooks/mount";

import style from "./BgNavContainer.module.scss";

interface Props
  extends DetailedHTMLProps<
    React.HTMLAttributes<HTMLDivElement>,
    HTMLDivElement
  > {
  readonly color: NavItemColor;
  readonly link: string;
}

export const BgNavContainer = ({ className, color, link, ...props }: Props) => {
  const pathState = useMatch(link);

  const isExist = pathState !== null;

  const { state, animationEnd } = useMount(isExist);

  return (
    state && (
      <div
        {...props}
        onAnimationEnd={animationEnd}
        has-color={color}
        is-exist={isExist.toString()}
        className={`${style.bgNavContainer} ${className}`}
      />
    )
  );
};
