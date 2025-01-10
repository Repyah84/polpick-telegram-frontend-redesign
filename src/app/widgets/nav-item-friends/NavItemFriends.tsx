import { useNavigate } from "react-router-dom";
import { BoxComponent } from "../../components/box/Box";
import { DetailedHTMLProps, HTMLAttributes } from "react";
import { mergeClassNames } from "../../libs/spinner/utils";

import roboTImage from "../../../assets/img/svg/robot.svg";
import { OrionComponent } from "../../components/orion/Orion";
import { PolPickPages } from "../../types/pages.enum";

import style from "./NavItemFriends.module.scss";

type Props = DetailedHTMLProps<HTMLAttributes<HTMLDivElement>, HTMLDivElement>;

export const NavItemFriends = ({ className, ...props }: Props) => {
  const navigation = useNavigate();

  return (
    <div
      {...props}
      className={mergeClassNames(style.navItemFriends, className)}
    >
      <BoxComponent
        boxColor="blue"
        boxContent={
          <div
            className={style.friendsItem}
            onClick={() => navigation(PolPickPages.FRIENDS)}
          >
            <OrionComponent
              className={style.orion}
              orionColor="white"
              orionType="sm"
            />

            <img className={style.image} src={roboTImage} alt="Robot" />

            <span className={style.title}>FRIENDS</span>
          </div>
        }
      />
    </div>
  );
};
