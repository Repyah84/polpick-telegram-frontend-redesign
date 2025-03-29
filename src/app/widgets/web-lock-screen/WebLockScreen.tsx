import { PlaceholderTitle } from "../placeholder/ui/title/PlaceholderTitle";
import { OrionComponent } from "../../components/orion/Orion";

import imageCode from "../../../assets/img/webp/qr.webp";
import friendsImage from "../../../assets/img/svg/friends.svg";
import rocketImage from "../../../assets/img/webp/rocket-fly.webp";
import coinGroup from "../../../assets/img/webp/coin-group.webp";

import style from "./WebLockScreen.module.scss";

export const WebLockScreenWidget = () => {
  return (
    <div className={style.webLockScreen}>
      <div className={style.hero}>
        <div className={style.bg} />

        <OrionComponent
          className={style.orion}
          orionColor="white"
          orionType="sm"
        />

        <img
          width={164}
          height={142}
          src={friendsImage}
          className={style.topImage}
        />

        <PlaceholderTitle
          className={style.own}
          titlePrefix={
            <img src={coinGroup} height={40} className={style.coinGroupImage} />
          }
          titlePostFix={
            <img src={rocketImage} width={123} className={style.rocketImage} />
          }
        />

        <PlaceholderTitle asShadow={true} className={style.shadow} />
      </div>

      <h2 className={style.subTitle}>Go to mobile Telegram</h2>

      <h3 className={style.available}>Game only available for smartphones</h3>

      <img
        width={272}
        height={275}
        src={imageCode}
        alt="code"
        className={style.imageCode}
      />

      <a className={style.link} href="https://t.me/luckyrocket" target="_blank">
        https://t.me/luckyrocket
      </a>
    </div>
  );
};
