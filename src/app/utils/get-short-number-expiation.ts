export const getShortNumberExpiation = (value: number): string => {
  if (value >= 1_000_000_000) {
    return format(value / 1_000_000_000, "kkk");
  }

  if (value >= 1_000_000) {
    return format(value / 1_000_000, "kk");
  }

  if (value >= 1_000) {
    return format(value / 1_000, "k");
  }

  return value.toFixed(0);
};

const format = (num: number, suffix: string) => {
  let formatted = num.toFixed(2);

  if (formatted.endsWith(".00")) {
    formatted = formatted.slice(0, -3);
  } else if (formatted.endsWith("0")) {
    formatted = formatted.slice(0, -1);
  }

  return `${formatted}${suffix}`;
};
