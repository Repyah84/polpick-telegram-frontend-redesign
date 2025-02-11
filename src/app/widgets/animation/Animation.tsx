import { DetailedHTMLProps, HTMLAttributes, useEffect, useRef } from "react";
import { mergeClassNames } from "../../libs/spinner/utils";
import { SlotsAnimation } from "../../pages/spin/ui/slot-machine/ui/animations/Animations";
import { PolPickSlotValue } from "../../types/slot-machine/slot-value";
import { ANIMATION_POSITION } from "./AnimationPosition";
import { LOTTIE } from "./LottieLoaderData";
import { useGames } from "../../hooks/games";

import style from "./Animation.module.scss";

type Props = DetailedHTMLProps<HTMLAttributes<HTMLDivElement>, HTMLDivElement>;

export const Animation = ({ className, ...props }: Props) => {
  const animationsData = useRef<Record<PolPickSlotValue, unknown>>(
    {} as Record<PolPickSlotValue, unknown>
  );

  const { slotsResult, updateGames } = useGames();

  useEffect(() => {
    void fetchAnimation();
  }, []);

  const fetchAnimation = async () => {
    for (const animation of LOTTIE) {
      const module = await animation.value();

      animationsData.current[animation.key] = module.default;
    }
  };

  const inAnimationEnd = () => {
    updateGames({ slotsResult: null });
  };

  return (
    <div className={mergeClassNames(style.animation, className)} {...props}>
      <div className={style.animationContainer}>
        {slotsResult?.reward &&
          animationsData.current[slotsResult.reward.value] !== undefined && (
            <div
              style={ANIMATION_POSITION.get(slotsResult.reward.value)}
              className={style.animationsContainer}
            >
              <SlotsAnimation
                animationData={animationsData.current[slotsResult.reward.value]}
                animationComplete={inAnimationEnd}
              />
            </div>
          )}
      </div>
    </div>
  );
};
