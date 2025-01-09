import { BoxComponent } from "../../../components/box/Box";
import { useCountdownTimer } from "../../../hooks/timer";

import style from "./Timer.module.scss";

export const PopupBoosterTimer = ({ value }: { value: number }) => {
  const {
    time: { h, m, s },
  } = useCountdownTimer(value);

  console.log(h, m, s);

  return (
    <div className={style.popupBoosterTimer}>
      <TimerItem value={h} title="Hours" />

      <TimerItem value={m} title="Minutes" />

      <TimerItem value={s} title="Seconds" />
    </div>
  );
};

const TimerItem = ({
  title,
  value,
}: {
  readonly value: string;
  readonly title: string;
}) => {
  return (
    <BoxComponent
      className={style.box}
      boxColor="darkGreen"
      boxContent={
        <div className={style.timerItem}>
          <span className={style.timerItemValue}>{value}</span>

          <span className={style.timerItemTitle}>{title}</span>
        </div>
      }
    />
  );
};
