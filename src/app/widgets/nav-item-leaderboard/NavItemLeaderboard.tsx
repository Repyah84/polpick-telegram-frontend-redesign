import { DetailedHTMLProps, HTMLAttributes } from "react";
import { BoxComponent } from "../../components/box/Box";
import { mergeClassNames } from "../../libs/spinner/utils";

import style from "./NavItemLeaderboard.module.scss";

type Props = DetailedHTMLProps<HTMLAttributes<HTMLDivElement>, HTMLDivElement>;

export const NavItemLeaderboard = ({ className, ...props }: Props) => {
  return (
    <div
      {...props}
      className={mergeClassNames(style.navItemLeaderboard, className)}
    >
      <BoxComponent
        boxColor="darkBlue"
        boxContent={
          <div className={style.leaderBoardItem}>
            <span>LEADERBOARD</span>
          </div>
        }
      />
    </div>
  );
};
