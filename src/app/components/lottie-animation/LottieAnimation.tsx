import { LottieOptions, useLottie } from "lottie-react";

const LottieAnimation = ({ options }: { options: LottieOptions }) => {
  const { View } = useLottie(options);

  return View;
};

export default LottieAnimation;
