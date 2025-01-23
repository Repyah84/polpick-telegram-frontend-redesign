import { DetailedHTMLProps, HTMLAttributes, memo } from "react";
import { useMatch, useNavigate } from "react-router-dom";
import { Button } from "../../pages/leaderboard/ui/button/Button";
import { mergeClassNames } from "../../libs/spinner/utils";
import { PolpickLinkToggle } from "../../types/link-toggle";

import style from "./ToggleBar.module.scss";

type Props = DetailedHTMLProps<
  HTMLAttributes<HTMLDivElement>,
  HTMLDivElement
> & {
  readonly navItems: PolpickLinkToggle[];
};

export const ToggleNavBar = memo(({ navItems, className, ...props }: Props) => {
  return (
    <div {...props} className={mergeClassNames(style.toggleNavBar, className)}>
      {navItems.map((navItem) => (
        <LeaderBoardNavItem key={navItem.link} {...navItem} />
      ))}
    </div>
  );
});

const LeaderBoardNavItem = ({ link, title, icon }: PolpickLinkToggle) => {
  const active = useMatch(link);
  const navigate = useNavigate();

  const onNavItemClick = () => {
    navigate(link);
  };

  return (
    <Button
      onClick={onNavItemClick}
      buttonColor="primary"
      buttonType={active ? "default" : "outline"}
      buttonContent={
        <div className={style.navItemContent}>
          {icon}

          <span>{title}</span>
        </div>
      }
    />
  );
};
