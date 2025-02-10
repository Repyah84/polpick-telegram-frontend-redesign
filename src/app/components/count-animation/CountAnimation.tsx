import { memo, useEffect, useState } from "react";

import style from "./CountAnimation.module.scss";

interface Props {
  readonly value: number;
  readonly duration: number;
  readonly startValue?: number;
}

export const CountAnimation = memo(
  ({ value, duration, startValue = 0 }: Props) => {
    const [displayValue, setDisplayValue] = useState(startValue);

    useEffect(() => {
      const startValue = displayValue;
      const difference = value - startValue;
      const startTime = performance.now();

      const step = (currentTime: number) => {
        const progress = Math.min((currentTime - startTime) / duration, 1);

        const currentValue = Math.floor(startValue + difference * progress);

        setDisplayValue(currentValue);

        if (progress < 1) {
          requestAnimationFrame(step);
        }
      };

      requestAnimationFrame(step);
    }, [value]);

    return (
      <div className={style.countAnimation}>
        <span>{displayValue.toLocaleString()}</span>
        <span className={style.cast}>{value.toLocaleString()}</span>
      </div>
    );
  }
);
