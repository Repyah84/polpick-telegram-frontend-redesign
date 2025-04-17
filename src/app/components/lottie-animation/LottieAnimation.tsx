import { LottieOptions, useLottie } from "lottie-react";
import { useEffect } from "react";

export const LottieAnimation = ({ options }: { options: LottieOptions }) => {
  const { View, destroy } = useLottie(options);

  useEffect(() => {
    return () => {
      destroy();
    };
  }, []);

  return View;
};
