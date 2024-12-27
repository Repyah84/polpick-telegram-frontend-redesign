import lostImage from "../../../../../assets/img/webp/emoji-lose.webp";

import { TimerComponent } from "../../../../components/timer/Timer";

import style from "./EnergyEmpty.module.scss";

interface Props {
  readonly isShow: boolean;
  readonly energyRefillTime: number;
}

export const EnergyEmptyUi = ({ isShow, energyRefillTime }: Props) => {
  return (
    isShow && (
      <div className={style.energyEmpty}>
        <div className={style.content}>
          <img width={96} height={80} src={lostImage} alt="game over" />

          <h2 className={style.title}>Oops, you're out of energy</h2>

          <div className={style.time}>
            <span className={style.titleTime}>Energy refills in</span>

            <TimerComponent run={true} time={energyRefillTime} />
          </div>
        </div>
      </div>
    )
  );
};
