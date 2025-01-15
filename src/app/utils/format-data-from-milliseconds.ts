import { getHoursFromMillisecond } from "./get-hours-from-ms";
import { getMinutesFromMillisecond } from "./get-minutes-from-ms";
import { getSecondsFromMilliseconds } from "./get-seconds-from-ms";

export const formatTimeFromMilliseconds = (milliseconds: number): string => {
  const hours = getHoursFromMillisecond(milliseconds);

  const minutes = getMinutesFromMillisecond(milliseconds);

  const seconds = getSecondsFromMilliseconds(milliseconds);

  return `${hours}:${minutes}:${seconds}`;
};
