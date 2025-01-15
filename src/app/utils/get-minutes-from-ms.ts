export const getMinutesFromMillisecond = (
  milliseconds: number,
  format: number | undefined = 2
) =>
  Math.floor((milliseconds % (1000 * 60 * 60)) / (1000 * 60))
    .toString()
    .padStart(format, "0");
