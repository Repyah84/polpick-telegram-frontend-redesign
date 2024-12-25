const options: Intl.DateTimeFormatOptions = {
  year: "numeric",
  month: "short",
  day: "numeric",
  hour: "numeric",
  minute: "numeric",
  second: "numeric",
  hour12: true,
};

export const format = (value: string, locale: string | undefined = "en-US") =>
  new Date(value).toLocaleString(locale, options);
