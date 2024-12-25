export const getMinutesFromMillisecond = (milliseconds: number) =>
  Math.floor((milliseconds % (1000 * 60 * 60)) / (1000 * 60))
    .toString()
    .padStart(2, "0");
