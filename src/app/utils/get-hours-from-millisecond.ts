export const getHoursFromMillisecond = (milliseconds: number) => Math.floor(milliseconds / (1000 * 60 * 60))
.toString()
.padStart(2, "0");
