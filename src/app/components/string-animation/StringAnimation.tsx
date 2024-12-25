import { memo, useEffect, useState } from "react";
import { CounterAnimatorComponent } from "../counter-animator/CounterAnimator";

import style from "./StringAnimation.module.scss";

export const StringAnimation = memo(({ value }: { value: string }) => {
  const [previousValue, setPreviousValue] = useState<string[]>([]);

  const [animationIndex, setAnimationIndex] = useState(-1);

  useEffect(() => {
    const arr = value.split("");

    setAnimationIndex((v) => {
      for (let i = 0; i < arr.length; i++) {
        if (arr[i] !== previousValue[i]) {
          return i;
        }
      }

      return v;
    });

    setPreviousValue(arr);

    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [value]);

  return (
    <div className={style.stringAnimation}>
      {previousValue.map((value, index) => (
        <CounterAnimatorComponent
          key={index}
          animation={index >= animationIndex}
          value={{ n: value }}
          delay={
            (index - animationIndex < 0 ? 0 : index - animationIndex) * 100
          }
        />
      ))}
    </div>
  );
});
