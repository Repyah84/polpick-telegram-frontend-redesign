import { useEffect, useRef, useState } from "react";
import { getHoursFromMillisecond } from "../utils/get-hours-from-ms";
import { getMinutesFromMillisecond } from "../utils/get-minutes-from-ms";
import { getSecondsFromMilliseconds } from "../utils/get-seconds-from-ms";
import { getDaysFromMilliseconds } from "../utils/get-days-from-ms";

interface TimeData {
  readonly s: string;
  readonly m: string;
  readonly h: string;
  readonly d: string;
}

const TIMER_DEFAULT_VALUE: TimeData = {
  d: "00",
  h: "00",
  m: "00",
  s: "00",
};

const TIMER_COUNTDOWN_VALUE = 1000;

export const useCountdownTimer = (value: number, format?: TimeData) => {
  const timerValue = useRef<number>(0);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const [time, setTime] = useState<TimeData>(format || TIMER_DEFAULT_VALUE);
  const [timeByMs, setTimeByMs] = useState<number>(0);

  useEffect(() => {
    const rest = value % TIMER_COUNTDOWN_VALUE;

    const clearTime = rest === 0 ? value : value - rest + TIMER_COUNTDOWN_VALUE;

    timerValue.current = clearTime;

    timeUpdate(clearTime);

    setTimeByMs(timerValue.current);

    startTimer(timerAction);

    return () => {
      clearTimer();
    };
  }, [value]);

  const timerAction = () => {
    if (timerValue.current <= 0) {
      return;
    }

    const time = timerValue.current - TIMER_COUNTDOWN_VALUE;
    timerValue.current = time;

    timeUpdate(time);

    setTimeByMs(timerValue.current);

    startTimer(timerAction);
  };

  const timeUpdate = (time: number) => {
    setTime(() => ({
      d: getDaysFromMilliseconds(time, format?.d.length),
      h: getHoursFromMillisecond(time, format?.h.length),
      m: getMinutesFromMillisecond(time, format?.m.length),
      s: getSecondsFromMilliseconds(time, format?.s.length),
    }));
  };

  const startTimer = (action: () => void) => {
    clearTimer();

    timer.current = setTimeout(action, TIMER_COUNTDOWN_VALUE);
  };

  const clearTimer = () => {
    if (timer.current === null) {
      return;
    }

    clearTimeout(timer.current);

    timer.current = null;
  };

  return { time, timeByMs, startTimer, clearTimer };
};
