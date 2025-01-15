export const getHoursFromMillisecond = (
  milliseconds: number,
  format: number | undefined = 2
) =>
  Math.floor((milliseconds / (1000 * 60 * 60)) % 24)
    .toString()
    .padStart(format, "0");
