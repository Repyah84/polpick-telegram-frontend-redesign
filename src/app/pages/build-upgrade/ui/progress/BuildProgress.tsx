import { DetailedHTMLProps, HTMLAttributes } from "react";
import { mergeClassNames } from "../../../../libs/spinner/utils";
import { ProgressBarComponent } from "../../../../components/progress-bar/ProgressBar";
import { NextStepInfo } from "../../../../types/astronaut/astronaut";
import { BUILD_AVATAR_NAME_CONFIG } from "../../../../configs/build-avatar-name";

import meteorImage from "../../../../../assets/img/svg/meteor.svg";

import style from "./BuildProgress.module.scss";

type Props = DetailedHTMLProps<
  HTMLAttributes<HTMLDivElement>,
  HTMLDivElement
> & {
  readonly progress: number;
  readonly nextStepInfo: NextStepInfo | null;
  readonly maxLevel: boolean;
  readonly level: number;
};

export const BuildProgress = ({
  progress,
  nextStepInfo,
  maxLevel,
  level,
  className,
  ...props
}: Props) => {
  const avatarLevel = `${BUILD_AVATAR_NAME_CONFIG[level]} (level ${level})`;

  return (
    <div className={mergeClassNames(style.buildProgress, className)} {...props}>
      <span>{avatarLevel}</span>

      <ProgressBarComponent
        progressColor="levelUp"
        progressRadius="6px"
        progress={progress}
        className={style.progress}
      />

      {maxLevel ? (
        <span className={style.maxLevelTitle}>You reached max level</span>
      ) : (
        nextStepInfo && (
          <div className={style.rewardWrapper}>
            <span>Upgrade {nextStepInfo.newItemName}</span>

            <div className={style.reward}>
              <span>+{nextStepInfo.additionalMeteorClaim}/hr</span>

              <img src={meteorImage} width={22} height={22} />
            </div>
          </div>
        )
      )}
    </div>
  );
};
