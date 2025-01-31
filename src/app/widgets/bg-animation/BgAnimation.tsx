import { DetailedHTMLProps, HTMLAttributes, memo } from "react";
import { mergeClassNames } from "../../libs/spinner/utils";
import { LottieAnimation } from "../../components/lottie-animation/LottieAnimation";
import type { LottieOptions } from "lottie-react";

import animationData from "../../../assets/lotties/bg-animation.json";

import style from "./BgAnimation.module.scss";

type Props = DetailedHTMLProps<HTMLAttributes<HTMLDivElement>, HTMLDivElement>;

export const BgAnimation = memo(({ className, ...props }: Props) => {
  const options: LottieOptions = {
    animationData,
    loop: true,
    autoplay: true,
  };

  return (
    <div className={mergeClassNames(style.bgAnimation, className)} {...props}>
      <LottieAnimation options={options} />
    </div>
  );
});
