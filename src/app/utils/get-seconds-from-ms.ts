export const getSecondsFromMilliseconds = (
  milliseconds: number,
  format: number | undefined = 2
) =>
  Math.floor((milliseconds % (1000 * 60)) / 1000)
    .toString()
    .padStart(format, "0");
