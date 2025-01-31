import { useMount } from "../../../../hooks/mount";
import { calculatePercentageDifference } from "../../../../utils/calculate-percentage-difference";
import { LottieOptions } from "lottie-react";
import { useSound } from "../../../../hooks/sounds";
import { useEffect } from "react";
import { LottieAnimation } from "../../../../components/lottie-animation/LottieAnimation";

import lostImage from "../../../../../assets/img/webp/emoji-lose.webp";
import fireImage from "../../../../../assets/img/webp/3d-fire.webp";
import AnimatedText from "../../../../components/animated-text/AnimatedText";

import style from "./GameOver.module.scss";

interface Props {
  readonly streak: number;
  readonly isStreak: boolean;
  readonly win: boolean | null;
  readonly price: number;
  readonly lastPrise: number;
  readonly coinsWon: number;
  readonly rocketandcoins: unknown;
  readonly hasMultiplayer: boolean;
}

export const GameOverComponent = ({
  price,
  lastPrise,
  win,
  streak,
  isStreak,
  coinsWon,
  rocketandcoins,
  hasMultiplayer,
}: Props) => {
  const isShow = win !== null;

  const options: LottieOptions = {
    animationData: rocketandcoins,
    loop: false,
    autoplay: true,
  };

  const { state, animationEnd } = useMount(isShow);

  const { startPlaySound } = useSound();

  const difference = calculatePercentageDifference(price, lastPrise);

  useEffect(() => {
    if (win === null) {
      return;
    }

    if (win) {
      startPlaySound("win");

      return;
    }

    startPlaySound("loose");
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [win]);

  return (
    state && (
      <div onAnimationEnd={animationEnd} className={style.gameOver}>
        <div className={style.content}>
          <div className={style.titleWrapper}>
            {win ? (
              <div className={style.imageContainer}></div>
            ) : (
              <img width="96" height="80" src={lostImage} alt="game over" />
            )}

            <h2 className={style.title}>
              {win ? (
                <AnimatedText
                  hasMultiplayer={hasMultiplayer}
                  textPartFirst={"You win"}
                  textPartSecond={`${coinsWon}!`}
                />
              ) : (
                "Almost Captain!"
              )}
            </h2>

            {win && (
              <div className={style.lottie}>
                <LottieAnimation options={options} />
              </div>
            )}
          </div>

          <div
            className={style.gameResult}
            is-animation={Boolean(win).toString()}
          >
            BTC Price
            {win !== null && (
              <span
                is-up={(price < lastPrise).toString()}
                className={style.titleResult}
              >
                <span>{price < lastPrise ? "+" : ""}</span>
                {difference}%
              </span>
            )}
          </div>

          <div
            className={style.gameResult}
            is-animation={Boolean(win).toString()}
          >
            From <span className={style.titleResult}>${price}</span>
            to <span className={style.titleResult}>${lastPrise}</span>
          </div>

          {win !== null && isStreak && (
            <div className={style.streak}>
              Streak <span className={style.titleResult}>x{streak}</span>
              <img src={fireImage} width={16} height={16} alt="fire" />
            </div>
          )}
        </div>
      </div>
    )
  );
};
