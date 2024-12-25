/* eslint-disable @typescript-eslint/no-unused-expressions */
/* eslint-disable react-hooks/exhaustive-deps */
import { ReactNode, useEffect, useRef, useState } from "react";
import { formatTime } from "../../utils/format-time";

import style from "./Timer.module.scss";

interface Props {
  readonly run: boolean;
  readonly time: number;
  readonly children?: ReactNode;
  readonly placeholder?: ReactNode;
  readonly timerStart?: (currentTime: number) => void;
  readonly timerOver?: () => void;
  readonly format?: (value: number) => string;
}

export const TimerComponent = ({
  run,
  time,
  children,
  placeholder,
  timerOver,
  timerStart,
  format = formatTime,
}: Props) => {
  const [timeValue, setTimeVale] = useState<{ n: string } | undefined>();

  const timeRef = useRef<number | undefined>();
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const rest = time % 1000;

    const clearTime = rest === 0 ? time : time - rest + 1000;

    timeRef.current = clearTime;

    setTimeVale(() => ({ n: format(clearTime) }));
  }, [time]);

  useEffect(() => {
    if (!run || timeRef.current === undefined || time <= 0) {
      return;
    }

    if (timeRef.current <= 0) {
      timerOver && timerOver();

      return;
    }

    timerRef.current = setTimeout(() => {
      if (timeRef.current === undefined) {
        return;
      }

      const time = timeRef.current - 1000;

      timeRef.current = time;

      setTimeVale(() => ({ n: format(time) }));

      timerStart && timerStart(timeRef.current);
    }, 1000);

    return () => {
      if (timerRef.current === null) {
        return;
      }

      clearTimeout(timerRef.current);

      timerRef.current = null;
    };
  }, [timeValue, time]);

  return (
    <div is-run={run.toString()} className={style.timer}>
      {children}

      {placeholder || <span>{timeValue?.n}</span>}
    </div>
  );
};
