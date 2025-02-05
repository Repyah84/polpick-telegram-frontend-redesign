import { HeroBg } from "../hero-bg/HeroBg";
import { BoxComponent } from "../../../../components/box/Box";

import astronaut from "../../../../../assets/img/svg/chill-astronaut.svg";
import meteor from "../../../../../assets/img/svg/meteor.svg";

import style from "./Hero.module.scss";

export const HeroWallet = () => {
  return (
    <div className={style.heroWallet}>
      <BoxComponent
        boxColor="darkBlueDark"
        className={style.box}
        boxContent={
          <div className={style.heroWrapper}>
            <div className={style.hero}>
              <img className={style.meteor} src={meteor} />

              <img className={style.astronaut} src={astronaut} />

              <HeroBg className={style.heroBg} />
            </div>
          </div>
        }
      />
    </div>
  );
};
