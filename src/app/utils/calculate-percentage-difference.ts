export const calculatePercentageDifference = (
  original: number,
  newNumber: number
): string => {
  const difference = newNumber - original;
  const percentageDifference = (difference / original) * 100;

  if (percentageDifference < 0 && percentageDifference > -0.001) {
    return "-0.001";
  }

  if (percentageDifference > 0 && percentageDifference < 0.001) {
    return "0.001";
  }

  return percentageDifference.toFixed(3);
};
