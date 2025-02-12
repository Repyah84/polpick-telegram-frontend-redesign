import { useContext } from "react";
import { LottieStateContext } from "../contexts/lottie";

export const useLottie = () => {
  const context = useContext(LottieStateContext);

  if (context === null) {
    throw new Error("Lottie context is not provide");
  }

  const { lottie, setLottie } = context;

  return { lottie, setLottie };
};
