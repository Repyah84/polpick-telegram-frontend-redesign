import { DetailedHTMLProps, HTMLAttributes, memo } from "react";
import { mergeClassNames } from "../../libs/spinner/utils";
import { LottieAnimation } from "../../components/lottie-animation/LottieAnimation";
import { LottieOptions } from "lottie-react";
import { useLocation } from "react-router-dom";
import { PolPickPages } from "../../types/pages.enum";

import animationData from "../../../assets/lotties/bg-animation.json";

import style from "./BgAnimation.module.scss";

type Props = DetailedHTMLProps<HTMLAttributes<HTMLDivElement>, HTMLDivElement>;

export const BgAnimation = memo(({ className, ...props }: Props) => {
  const { pathname } = useLocation();

  const isShow =
    pathname !== `/${PolPickPages.PREDICT}` && pathname !== PolPickPages.SPIN;

  const options: LottieOptions = {
    animationData,
    loop: true,
    autoplay: true,
  };

  return (
    isShow && (
      <div className={mergeClassNames(style.bgAnimation, className)} {...props}>
        <LottieAnimation options={options} />
      </div>
    )
  );
});
