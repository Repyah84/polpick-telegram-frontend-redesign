import { LottieOptions, useLottie } from "lottie-react";

export const LottieAnimation = ({ options }: { options: LottieOptions }) => {
  const { View } = useLottie(options);

  return View;
};
