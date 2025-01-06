import { NavBarLayOut } from "./ui/layout/nav-bar-layout";
import { DetailedHTMLProps, HTMLAttributes } from "react";
import { NavItems } from "./ui/nav-items/NavItems";
import { NavBarLiner } from "./ui/liner/Liner";
import { mergeClassNames } from "../../libs/spinner/utils";

import style from "./NavBar.module.scss";

export const NavbarWidget = ({
  className,
  ...prompt
}: DetailedHTMLProps<HTMLAttributes<HTMLDivElement>, HTMLDivElement>) => {
  return (
    <div {...prompt} className={mergeClassNames(style.navBarWidget, className)}>
      <NavItems className={style.navItems} />

      <NavBarLayOut className={style.layout} />

      <NavBarLiner className={style.liner} />
    </div>
  );
};
