import { getHoursFromMillisecond } from "./get-hours-from-millisecond";
import { getMinutesFromMillisecond } from "./get-minutes-from-millisecond";
import { getSecondsFromMilliseconds } from "./get-seconds-from-milliseconds";

export const formatTimeFromMilliseconds = (milliseconds: number): string => {
  const hours = getHoursFromMillisecond(milliseconds);

  const minutes = getMinutesFromMillisecond(milliseconds);

  const seconds = getSecondsFromMilliseconds(milliseconds);

  return `${hours}:${minutes}:${seconds}`;
};
