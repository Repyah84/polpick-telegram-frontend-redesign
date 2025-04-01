import { DetailedHTMLProps, HTMLAttributes } from "react";
import { BoxComponent } from "../../../../components/box/Box";
import { mergeClassNames } from "../../../../libs/spinner/utils";
import { useCountdownTimer } from "../../../../hooks/timer";
import { ProgressBarComponent } from "../../../../components/progress-bar/ProgressBar";
import { CountAnimation } from "../../../../components/count-animation/CountAnimation";

import energy from "../../../../../assets/img/webp/energy-container.webp";

import style from "./Energy.module.scss";

type Props = DetailedHTMLProps<
  HTMLAttributes<HTMLDivElement>,
  HTMLDivElement
> & {
  readonly time: number;
  readonly currentEnergy: number;
  readonly maxEnergy: number;
};

export const Energy = ({
  currentEnergy,
  maxEnergy,
  time,
  className,
  ...props
}: Props) => {
  const {
    time: { m, s },
  } = useCountdownTimer({ value: time });

  const progress =
    currentEnergy > maxEnergy ? 100 : (currentEnergy / maxEnergy) * 100;
  const isShowTimer = maxEnergy > currentEnergy;

  return (
    <div className={mergeClassNames(style.energy, className)} {...props}>
      <BoxComponent
        boxColor="blueBlueDark"
        boxContent={
          <div className={style.energyContent}>
            <div className={style.imageWrapper}>
              <img src={energy} className={style.image} />
            </div>

            <div className={style.energyContainer}>
              <div className={style.top}>
                {isShowTimer && (
                  <div className={style.time}>
                    {m}:{s}
                  </div>
                )}

                <span
                  is-show-timer={isShowTimer.toString()}
                  className={style.progressValue}
                >
                  <CountAnimation duration={2000} value={currentEnergy} />/
                  {maxEnergy}
                </span>
              </div>

              <ProgressBarComponent
                progressColor="primary"
                className={style.progress}
                progress={progress}
              />
            </div>
          </div>
        }
      ></BoxComponent>
    </div>
  );
};
