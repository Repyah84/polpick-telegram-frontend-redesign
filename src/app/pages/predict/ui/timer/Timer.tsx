import { ReactNode, useState } from "react";
import { TimerComponent } from "../../../../components/timer/Timer";

import style from "./Timer.module.scss";
import { useSound } from "../../../../hooks/sounds";

type TimeZone = "firstPart" | "secondPart" | "thirdPart" | "";

interface Props {
  readonly run: boolean;
  readonly time: number;
  readonly children?: ReactNode;
  readonly timOver?: () => void;
}

export const EarnPageTimerUi = (props: Props) => {
  const { startPlaySound } = useSound();

  const [timeZone, setTimeZone] = useState<TimeZone>("");

  const updateTimeZone = (currentTime: number) => {
    setTimeZone(() => {
      const percentage = (currentTime / props.time) * 100;

      if (percentage > 50) {
        return "firstPart";
      }

      if (percentage > 20) {
        return "secondPart";
      }

      startPlaySound("countDown");

      return "thirdPart";
    });
  };

  return (
    <div data-step={timeZone} className={style.timer}>
      <TimerComponent timerStart={updateTimeZone} {...props} />
    </div>
  );
};
