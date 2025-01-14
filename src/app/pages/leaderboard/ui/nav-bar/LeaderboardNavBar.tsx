import { DetailedHTMLProps, HTMLAttributes, memo, ReactNode } from "react";
import { PolPickPages } from "../../../../types/pages.enum";
import { useMatch, useNavigate } from "react-router-dom";
import { Button } from "../button/Button";

import meteorIcon from "../../../../../assets/img/svg/meteor.svg";

import style from "./LeaderboardNavBar.module.scss";
import { mergeClassNames } from "../../../../libs/spinner/utils";

interface Link {
  readonly link: string;
  readonly title: string;
  readonly icon?: ReactNode;
}

type Props = DetailedHTMLProps<HTMLAttributes<HTMLDivElement>, HTMLDivElement>;

export const LeaderboardNavBar = memo(({ className, ...props }: Props) => {
  const navItems: Link[] = [
    {
      link: PolPickPages.LEADERBOARD,
      title: "earned",
      icon: <img width={24} src={meteorIcon} />,
    },
    {
      link: `${PolPickPages.LEADERBOARD}/${PolPickPages.LEADERBOARD_REFERRALS}`,
      title: "Referrals invites",
    },
  ];

  return (
    <div
      {...props}
      className={mergeClassNames(style.leaderboardNavBar, className)}
    >
      {navItems.map((navItem) => (
        <LeaderBoardNavItem key={navItem.link} {...navItem} />
      ))}
    </div>
  );
});

const LeaderBoardNavItem = ({ link, title, icon }: Link) => {
  const active = useMatch(link);
  const navigate = useNavigate();

  const obNavItemClick = () => {
    navigate(link);
  };

  return (
    <Button
      onClick={obNavItemClick}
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
