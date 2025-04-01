import { DetailedHTMLProps, HTMLAttributes, useEffect, useState } from "react";
import { useSound } from "../../../../hooks/sounds";
import { useCountdownTimer } from "../../../../hooks/timer";
import { WatchIconComponent } from "../../../../components/icons/watch/Watch";
import { mergeClassNames } from "../../../../libs/spinner/utils";

import style from "./Timer.module.scss";

type TimeZone = "firstPart" | "secondPart";

interface Props
  extends DetailedHTMLProps<HTMLAttributes<HTMLDivElement>, HTMLDivElement> {
  readonly time: number;
}

export const EarnPageTimerUi = ({ time, className, ...props }: Props) => {
  const {
    time: { m, s },
    timeByMs,
  } = useCountdownTimer({ value: time });

  const { startPlaySound } = useSound();

  const [timeZone, setTimeZone] = useState<TimeZone>("firstPart");

  useEffect(() => {
    setTimeZone(() => {
      const percentage = (timeByMs / time) * 100;

      if (percentage > 20) {
        return "firstPart";
      }

      startPlaySound("countDown");

      return "secondPart";
    });
  }, [timeByMs]);

  return (
    <div
      data-step={timeZone}
      className={mergeClassNames(style.timer, className)}
      {...props}
    >
      <div className={style.container}>
        <WatchIconComponent />

        <span className={style.currentTime}>
          {m}:{s}
        </span>
      </div>
    </div>
  );
};
