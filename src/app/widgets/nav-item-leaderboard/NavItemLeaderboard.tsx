import { DetailedHTMLProps, HTMLAttributes } from "react";
import { BoxComponent } from "../../components/box/Box";
import { mergeClassNames } from "../../libs/spinner/utils";
import { coin } from "../../layout/app-layout/AppImages";

import style from "./NavItemLeaderboard.module.scss";

type Props = DetailedHTMLProps<HTMLAttributes<HTMLDivElement>, HTMLDivElement>;

export const NavItemLeaderboard = ({ className, ...props }: Props) => {
  //TODO ad navigation => useNavigate()

  return (
    <div
      {...props}
      className={mergeClassNames(style.navItemLeaderboard, className)}
    >
      <BoxComponent
        boxColor="darkBlue"
        boxContent={
          <div className={style.leaderBoardItem}>
            <img className={style.image} src={coin} alt="Leaderboard" />

            <span className={style.title}>LEADERBOARD</span>
          </div>
        }
      />
    </div>
  );
};
