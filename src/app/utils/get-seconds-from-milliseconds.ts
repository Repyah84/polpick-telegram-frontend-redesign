export const getSecondsFromMilliseconds = (milliseconds: number) =>
  Math.floor((milliseconds % (1000 * 60)) / 1000)
    .toString()
    .padStart(2, "0");
