import { BoxComponent } from "../../components/box/Box";

// import starBlick from "../../../assets/img/svg/star-blick.svg";

import roboTImage from "../../../assets/img/svg/robot.svg";

import style from "./NavItemFriends.module.scss";

export const NavItemFriends = () => {
  return (
    <div className={style.navItemFriends}>
      <BoxComponent
        boxColor="blue"
        boxContent={
          <div className={style.friendsItem}>
            <img className={style.image} src={roboTImage} alt="Robot" />

            <span className={style.title}>FRIENDS</span>
          </div>
        }
      />
    </div>
  );
};
