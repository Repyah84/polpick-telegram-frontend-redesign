import { DetailedHTMLProps, HTMLAttributes } from "react";
import { mergeClassNames } from "../../../../libs/spinner/utils";
import { ProgressBarComponent } from "../../../../components/progress-bar/ProgressBar";

import meteorImage from "../../../../../assets/img/svg/meteor.svg";

import style from "./BuildProgress.module.scss";

type Props = DetailedHTMLProps<
  HTMLAttributes<HTMLDivElement>,
  HTMLDivElement
> & {
  readonly progress: number;
};

export const BuildProgress = ({ className, progress, ...props }: Props) => {
  return (
    <div className={mergeClassNames(style.buildProgress, className)} {...props}>
      <span>Astronaut</span>

      <ProgressBarComponent
        progressColor="levelUp"
        progressRadius="6px"
        progress={progress}
        className={style.progress}
      />

      <div className={style.rewardWrapper}>
        <span>upgrade the skin</span>

        <div className={style.reward}>
          <span>+{0.0004}/hr</span>

          <img src={meteorImage} width={22} height={22} />
        </div>
      </div>
    </div>
  );
};
