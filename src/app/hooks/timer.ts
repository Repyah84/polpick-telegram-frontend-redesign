import { useEffect, useRef, useState } from "react";
import { getHoursFromMillisecond } from "../utils/get-hours-from-millisecond";
import { getMinutesFromMillisecond } from "../utils/get-minutes-from-millisecond";
import { getSecondsFromMilliseconds } from "../utils/get-seconds-from-milliseconds";

interface TimeData {
  readonly s: string;
  readonly m: string;
  readonly h: string;
}

const TIMER_DEFAULT_VALUE: TimeData = {
  h: "00",
  m: "00",
  s: "00",
};

const TIMER_COUNTDOWN_VALUE = 1000;

export const useCountdownTimer = (value: number) => {
  const timerValue = useRef<number>(0);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const [time, setTime] = useState<TimeData>(TIMER_DEFAULT_VALUE);

  useEffect(() => {
    const rest = value % TIMER_COUNTDOWN_VALUE;

    const clearTime = rest === 0 ? value : value - rest + TIMER_COUNTDOWN_VALUE;

    timerValue.current = clearTime;

    timeUpdate(clearTime);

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

    startTimer(timerAction);
  };

  const timeUpdate = (time: number) => {
    setTime(() => ({
      h: getHoursFromMillisecond(time),
      m: getMinutesFromMillisecond(time),
      s: getSecondsFromMilliseconds(time),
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

  return { time, startTimer, clearTimer };
};
