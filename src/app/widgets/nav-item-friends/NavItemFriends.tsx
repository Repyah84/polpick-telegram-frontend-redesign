import { BoxComponent } from "../../components/box/Box";

// import starBlick from "../../../assets/img/svg/star-blick.svg";

import style from "./NavItemFriends.module.scss";

export const NavItemFriends = () => {
  return (
    <div className={style.navItemFriends}>
      <BoxComponent
        boxColor="blue"
        boxContent={
          <div className={style.friendsItem}>
            {/* <img
              width={40}
              className={style.image}
              src={starBlick}
              alt="Star"
            /> */}
            <span>FRIENDS</span>
          </div>
        }
      />
    </div>
  );
};
