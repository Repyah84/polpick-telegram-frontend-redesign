import { LottieAnimation } from "../../../../../../components/lottie-animation/LottieAnimation";
import { useMemo } from "react";

import type { LottieOptions } from "lottie-react";

interface Props {
  readonly animationData: unknown;
  readonly animationComplete: () => void;
}

export const SlotsAnimation = ({ animationData, animationComplete }: Props) => {
  const getOptions = useMemo(() => {
    const options: LottieOptions = {
      animationData,
      loop: false,
      autoplay: true,
      onComplete: animationComplete,
    };

    return options;
  }, [animationData]);

  return <LottieAnimation options={getOptions} />;
};
