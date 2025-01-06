/* eslint-disable @typescript-eslint/no-unused-expressions */
import { CSSProperties, memo, useEffect, useState } from "react";

import style from "./CounterAnimator.module.scss";

interface Props {
  readonly value: { n: string };
  readonly animation?: boolean;
  readonly delay?: number;
  readonly animationStart?: () => void;
  readonly animationDone?: () => void;
}

export const CounterAnimatorComponent = memo(
  ({
    value,
    delay = 0,
    animation = true,
    animationDone,
    animationStart,
  }: Props) => {
    const [previousValue, setPreviousValue] = useState<string>(value.n);

    const [counter, setCounter] = useState(0);

    useEffect(() => {
      setCounter((value) => value + 1);

      return () => {
        setCounter(1);
      };
    }, [value]);

    const onAnimationEnd = () => {
      setPreviousValue(value.n);

      setCounter(1);

      animationDone && animationDone();
    };

    const onAnimationStart = () => {
      animationStart && animationStart();
    };

    const isNumber = value.n !== "." && value.n !== ",";

    const animationRun = isNumber && counter >= 2 && animation;

    return (
      <div
        style={
          {
            "--polpick-counter-animation-delay": `${delay}ms`,
            // "--polpick-counter-animation-letter-width": `${letterWidth}px`,
          } as CSSProperties
        }
        is-number={isNumber.toString()}
        className={style.counterAnimator}
      >
        <div
          is-animation={animationRun.toString()}
          onAnimationStart={onAnimationStart}
          className={style.currentValue}
        >
          {value.n}
        </div>

        {animationRun && (
          <div
            is-animation={animationRun.toString()}
            onAnimationEnd={onAnimationEnd}
            className={style.previousValue}
          >
            {previousValue}
          </div>
        )}
      </div>
    );
  }
);
