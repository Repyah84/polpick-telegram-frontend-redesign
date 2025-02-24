import { DetailedHTMLProps, HTMLAttributes } from "react";
import { mergeClassNames } from "../../libs/spinner/utils";
import { PlaceholderTitle } from "./ui/title/PlaceholderTitle";
import { PlaceholderSocial } from "./ui/social/PlaceholderSocial";

import { SixDotsScale } from "react-svg-spinners";

import friendsImage from "../../../assets/img/svg/friends.svg";
import rocketImage from "../../../assets/img/webp/rocket-fly.webp";
import coinGroup from "../../../assets/img/webp/coin-group.webp";
import coin from "../../../assets/img/webp/coin.webp";
import coinAra from "../../../assets/img/webp/coin_rare.webp";

import style from "./Placeholder.module.scss";

type Props = DetailedHTMLProps<HTMLAttributes<HTMLDivElement>, HTMLDivElement>;

export const Placeholder = ({ className, ...props }: Props) => {
  return (
    <div className={mergeClassNames(style.placeholder, className)} {...props}>
      <div className={style.top}>
        <div className={style.coinImageContainer}>
          <img src={coin} width={65} height={65} />
        </div>

        <div className={style.coinImageContainerSmall}>
          <img src={coin} width={45} height={45} />
        </div>

        <div className={style.coinAraImageContainerSmall}>
          <img src={coinAra} width={36} height={36} />
        </div>

        <div className={style.coinAraImageContainerSmallTwo}>
          <img src={coinAra} width={36} height={36} />
        </div>

        <div className={style.coinAraImageContainerSmallTwoBlur}>
          <img src={coinAra} width={36} height={36} />
        </div>

        <div className={style.bgLur} />

        <div className={style.bgLurLeft} />

        <img
          width={278}
          height={240}
          src={friendsImage}
          className={style.topImage}
        />

        <PlaceholderTitle
          className={style.own}
          titlePrefix={
            <img src={coinGroup} height={60} className={style.coinGroupImage} />
          }
          titlePostFix={
            <img src={rocketImage} width={234} className={style.rocketImage} />
          }
        />

        <PlaceholderTitle asShadow={true} className={style.shadow} />
      </div>

      <div className={style.bottom}>
        <div className={style.pending}>
          <SixDotsScale
            color="hsla(180, 100%, 50%, 1)"
            width={60}
            height={60}
          />

          <span className={style.pendingTitle}>loading</span>
        </div>

        <div className={style.socialContainer}>
          <h3 className={style.more}>More info in official channels</h3>

          <PlaceholderSocial className={style.social} />
        </div>
      </div>
    </div>
  );
};
