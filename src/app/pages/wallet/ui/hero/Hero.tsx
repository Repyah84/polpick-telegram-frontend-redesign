import { HeroBg } from "../hero-bg/HeroBg";
import { BoxComponent } from "../../../../components/box/Box";
import { HeroBgDescription } from "../hero-bg-description/HeroBgDescription";
import { useUserInfo } from "../../../../hooks/user-info";
import { HeroWidget } from "../hero-widget/HeroWidget";
import { DetailedHTMLProps, HTMLAttributes } from "react";
import { mergeClassNames } from "../../../../libs/spinner/utils";

import astronaut from "../../../../../assets/img/svg/chill-astronaut.svg";
import meteor from "../../../../../assets/img/svg/meteor.svg";
import outline from "../../../../../assets/img/svg/wallet/outline.svg";

import style from "./Hero.module.scss";

const DESCRIPTIONS: string[] = [
  "Earn Lucky Currency automatically every hour",
  "Used as points to increase your $ROCKET airdrop share",
  "Boost your production by playing, spinning, and progressing",
];

type Props = DetailedHTMLProps<HTMLAttributes<HTMLDivElement>, HTMLDivElement>;

export const HeroWallet = ({ className, ...props }: Props) => {
  const { userData } = useUserInfo();

  return (
    <div className={mergeClassNames(style.heroWallet, className)} {...props}>
      <BoxComponent
        boxColor="darkBlueDark"
        className={style.box}
        boxContent={
          <div className={style.heroWrapper}>
            <img className={style.meteor} src={meteor} />

            <img className={style.astronaut} src={astronaut} />

            <div className={style.meteorBalanceContainer}>
              <span className={style.meteorBalance}>
                {(userData?.meteorInfo?.totalMeteors ?? 0).toFixed(6)}
              </span>

              <span className={style.meteorBalanceTitle}>Total Lucky</span>
            </div>

            <HeroWidget
              className={style.miningSpeedPerHour}
              value={userData?.meteorInfo?.miningSpeedPerHour ?? 0}
            />

            <HeroBg className={style.heroBg} />
          </div>
        }
      />

      <BoxComponent
        className={style.heroBoxDescription}
        boxColor="brownBlueDark"
        boxContent={
          <div className={style.heroDescription}>
            <HeroBgDescription className={style.heroDescriptionBg} />

            <div className={style.heroDescriptionContent}>
              <div className={style.heroDescriptions}>
                {DESCRIPTIONS.map((item, index) => (
                  <div className={style.description} key={index}>
                    <div className={style.circle} />

                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className={style.outlineContainer}>
              <img className={style.outline} src={outline} />
            </div>
          </div>
        }
      />
    </div>
  );
};
