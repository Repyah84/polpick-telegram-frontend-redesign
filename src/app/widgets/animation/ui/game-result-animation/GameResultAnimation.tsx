import { LottieOptions } from "lottie-react";
import { useLottie } from "../../../../hooks/lottie";
import { memo, useEffect, useState } from "react";
import { LottieAnimation } from "../../../../components/lottie-animation/LottieAnimation";
import { PolPickSlotValue } from "../../../../types/slot-machine/slot-value";

import style from "./GameResultAnimation.module.scss";

export type GameMultiplayer = Extract<
  PolPickSlotValue,
  "multiplier_2x" | "multiplier_3x" | "multiplier_5x"
>;

interface Props {
  readonly multiplayer: GameMultiplayer;
  readonly win: boolean | null;
  readonly anchorPosition: number | null;
  readonly animationend: () => void;
}

const LottieLoop = ({ options }: { options: LottieOptions }) => {
  return (
    <div className={style.lottieLoop}>
      <LottieAnimation options={options} />
    </div>
  );
};

const LottieWin = ({
  options,
  anchorPosition,
  animationAnd,
  updateAnimationState,
}: {
  options: LottieOptions;
  anchorPosition: number;
  animationAnd: () => void;
  updateAnimationState: () => void;
}) => {
  useEffect(() => {
    updateAnimationState();
  }, []);

  return (
    <div
      onAnimationEnd={animationAnd}
      style={
        {
          "--polpick-game-anchor-position": `${anchorPosition}px`,
        } as React.CSSProperties
      }
      className={style.lottieWin}
    >
      <LottieAnimation options={options} />
    </div>
  );
};

const LottieLose = ({
  options,
  updateAnimationState,
}: {
  options: LottieOptions;
  updateAnimationState: () => void;
}) => {
  useEffect(() => {
    updateAnimationState();
  }, []);

  return (
    <div className={style.lottieLose}>
      <LottieAnimation options={options} />
    </div>
  );
};

export const GameResultAnimation = memo(
  ({ win, multiplayer, anchorPosition, animationend }: Props) => {
    const { lottie } = useLottie();

    const [hasFinalAnimation, setHasFinalAnimation] = useState(false);

    const updateAnimationState = () => {
      setHasFinalAnimation(true);
    };

    const lottieLoopOptions: LottieOptions = {
      animationData: lottie[`${multiplayer}_loop`],
      loop: true,
      autoplay: true,
    };

    const lottieWinOptions: LottieOptions = {
      animationData: lottie[`${multiplayer}_win`],
      loop: true,
      autoplay: true,
    };

    const lottieLoseOptions: LottieOptions = {
      animationData: lottie[`${multiplayer}_lose`],
      loop: false,
      autoplay: true,
      onComplete: animationend,
    };

    return win === null && !hasFinalAnimation ? (
      <LottieLoop options={lottieLoopOptions} />
    ) : win ? (
      anchorPosition !== null && (
        <LottieWin
          options={lottieWinOptions}
          anchorPosition={anchorPosition}
          animationAnd={animationend}
          updateAnimationState={updateAnimationState}
        />
      )
    ) : (
      <LottieLose
        options={lottieLoseOptions}
        updateAnimationState={updateAnimationState}
      />
    );
  }
);
