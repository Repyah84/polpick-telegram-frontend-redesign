import { TimerComponent } from "../../../../../../components/timer/Timer";

import image from "../../../../../../../assets/img/webp/slots-item.webp";

import style from "./SlotsItem.module.scss";

interface Props {
  readonly time: number;
  readonly showTimer: boolean;
}

export const SlotsItem = ({ time, showTimer }: Props) => {
  return (
    <div className={style.slotsItem}>
      {showTimer && (
        <div className={style.timer}>
          <span className={style.timerTitle}>Next refill in</span>

          <span className={style.timerWrapper}>
            <TimerComponent time={time} run={true} />
          </span>
        </div>
      )}

      <img className={style.image} src={image} />
    </div>
  );
};
