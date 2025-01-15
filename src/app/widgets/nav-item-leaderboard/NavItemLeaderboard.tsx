import { DetailedHTMLProps, HTMLAttributes } from "react";
import { BoxComponent } from "../../components/box/Box";
import { mergeClassNames } from "../../libs/spinner/utils";
import { coin } from "../../layout/app-layout/AppImages";
import { OrionComponent } from "../../components/orion/Orion";
import { useNavigate } from "react-router-dom";
import { PolPickPages } from "../../types/pages.enum";

import style from "./NavItemLeaderboard.module.scss";

type Props = DetailedHTMLProps<HTMLAttributes<HTMLDivElement>, HTMLDivElement>;

export const NavItemLeaderboard = ({ className, ...props }: Props) => {
  const navigate = useNavigate();

  const onNavigate = () => {
    navigate(`/${PolPickPages.LEADERBOARD}`);
  };

  return (
    <div
      {...props}
      className={mergeClassNames(style.navItemLeaderboard, className)}
      onClick={onNavigate}
    >
      <BoxComponent
        boxColor="darkBlue"
        boxContent={
          <div className={style.leaderBoardItem}>
            <OrionComponent
              className={style.orion}
              orionColor="white"
              orionType="sm"
            />

            <img className={style.image} src={coin} alt="Leaderboard" />

            <span className={style.title}>LEADERBOARD</span>
          </div>
        }
      />
    </div>
  );
};
