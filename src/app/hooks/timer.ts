import { useEffect, useRef, useState } from "react";
import { getHoursFromMillisecond } from "../utils/get-hours-from-ms";
import { getMinutesFromMillisecond } from "../utils/get-minutes-from-ms";
import { getSecondsFromMilliseconds } from "../utils/get-seconds-from-ms";
import { getDaysFromMilliseconds } from "../utils/get-days-from-ms";

export interface TimeDate {
  readonly s: string;
  readonly m: string;
  readonly h: string;
  readonly d: string;
}

export interface TimerData {
  readonly step?: number;
  readonly value?: number;
  readonly format?: TimeDate;
  readonly timerEnd?: () => void;
  readonly timerComplete?: () => void;
}

const TIMER_DEFAULT_VALUE: TimeDate = {
  d: "00",
  h: "00",
  m: "00",
  s: "00",
};

const TIMER_COUNTDOWN_VALUE = 1000;

export const useCountdownTimer = ({
  step,
  value,
  format,
  timerComplete,
  timerEnd,
}: TimerData) => {
  const timerValueRef = useRef<number>(0);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const [timerValue, setTimerValue] = useState(value);
  const [timeByMs, setTimeByMs] = useState<number>(0);
  const [time, setTime] = useState<TimeDate>(format ?? TIMER_DEFAULT_VALUE);
  const [countdownValue, setCountdownValue] = useState(
    step ?? TIMER_COUNTDOWN_VALUE
  );

  useEffect(() => {
    if (timerValue === undefined) {
      return;
    }

    const rest = timerValue % countdownValue;

    const clearTime = timerValue - rest;

    if (clearTime <= 0) {
      return;
    }

    timerUpdate(clearTime);

    startTimer(timerAction, rest === 0 ? countdownValue : rest);

    return () => {
      clearTimer();
    };
  }, [timerValue, countdownValue]);

  const timerUpdate = (value: number) => {
    timerValueRef.current = value;

    timeUpdate(value);

    setTimeByMs(value);
  };

  const timerAction = () => {
    const time = timerValueRef.current - countdownValue;

    timerUpdate(time);

    if (timerComplete !== undefined) {
      timerComplete();
    }

    if (timerEnd !== undefined && time === 0) {
      timerEnd();
    }

    if (time > 0) {
      startTimer(timerAction, countdownValue);
    }
  };

  const timeUpdate = (time: number) => {
    setTime(() => ({
      d: getDaysFromMilliseconds(time, format?.d.length),
      h: getHoursFromMillisecond(time, format?.h.length),
      m: getMinutesFromMillisecond(time, format?.m.length),
      s: getSecondsFromMilliseconds(time, format?.s.length),
    }));
  };

  const startTimer = (action: () => void, time: number) => {
    clearTimer();

    timerRef.current = setTimeout(action, time);
  };

  const clearTimer = () => {
    if (timerRef.current === null) {
      return;
    }

    clearTimeout(timerRef.current);

    timerRef.current = null;
  };

  const timerRun = (time: number, step?: number) => {
    setTimerValue(() => time);
    setCountdownValue(() => step ?? TIMER_COUNTDOWN_VALUE);
  };

  return { time, timeByMs, timerRun, clearTimer };
};
