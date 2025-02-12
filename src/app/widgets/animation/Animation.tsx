import {
  DetailedHTMLProps,
  HTMLAttributes,
  memo,
  useEffect,
  useState,
} from "react";
import { mergeClassNames } from "../../libs/spinner/utils";
import { SlotsAnimation } from "../../pages/spin/ui/slot-machine/ui/animations/Animations";
import { ANIMATION_POSITION } from "./AnimationPosition";
import { useGames } from "../../hooks/games";
import { useLottie } from "../../hooks/lottie";
import {
  GameMultiplayer,
  GameResultAnimation,
} from "./ui/game-result-animation/GameResultAnimation";
import { PolPickSlotValue } from "../../types/slot-machine/slot-value";
import { useNavigate } from "react-router-dom";
import { PolPickPages } from "../../types/pages.enum";

import style from "./Animation.module.scss";

type Props = DetailedHTMLProps<HTMLAttributes<HTMLDivElement>, HTMLDivElement>;

export const Animation = memo(({ className, ...props }: Props) => {
  const navigate = useNavigate();

  const { slotsResult, predictResult, updateGames } = useGames();
  const { lottie } = useLottie();

  const [multiplayer, setMultiplayer] = useState<GameMultiplayer | null>();
  const [animate, setAnimate] = useState<unknown>();
  const [result, setResult] = useState<PolPickSlotValue | null>(null);

  useEffect(() => {
    if (
      slotsResult !== null &&
      slotsResult.reward !== null &&
      lottie[slotsResult.reward.value] !== undefined
    ) {
      const result = slotsResult.reward.value;

      setResult(result);
      setAnimate(lottie[result]);

      updateGames({ predictResult: null });

      return;
    }

    updateGames({ slotsResult: null });
  }, [slotsResult]);

  const inAnimationEnd = () => {
    setAnimate(null);

    if (
      result === "multiplier_2x" ||
      result === "multiplier_3x" ||
      result === "multiplier_5x"
    ) {
      setMultiplayer(result);

      navigate(PolPickPages.PREDICT);

      return;
    }

    updateGames({ slotsResult: null });
  };

  const predictAnimationEnd = () => {
    updateGames({ slotsResult: null });

    setAnimate(null);
    setMultiplayer(null);
  };

  const getAnchorPosition = () => {
    const element = document.querySelector(
      '[chart-container="result-animation"]'
    );

    if (element === null) {
      return null;
    }

    const { top } = element.getBoundingClientRect();

    return top;
  };

  return (
    <div className={mergeClassNames(style.animation, className)} {...props}>
      <div className={style.animationContainer}>
        {animate !== null && animate !== undefined && result && (
          <div
            style={ANIMATION_POSITION.get(result)}
            className={style.animationsContainer}
          >
            <SlotsAnimation
              animationData={animate}
              animationComplete={inAnimationEnd}
            />
          </div>
        )}

        {multiplayer && (
          <div className={style.gameAnimationContainer}>
            <GameResultAnimation
              win={predictResult}
              multiplayer={multiplayer}
              anchorPosition={getAnchorPosition()}
              animationend={predictAnimationEnd}
            />
          </div>
        )}
      </div>
    </div>
  );
});
