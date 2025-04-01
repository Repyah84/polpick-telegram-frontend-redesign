import { DetailedHTMLProps, HTMLAttributes } from "react";
import { ProgressBarComponent } from "../../../../components/progress-bar/ProgressBar";
import { mergeClassNames } from "../../../../libs/spinner/utils";

import style from "./PopupWithdrawProgress.module.scss";

type Props = DetailedHTMLProps<
  HTMLAttributes<HTMLDivElement>,
  HTMLDivElement
> & {
  readonly userLevel: number;
  readonly userLevelProgress: number;
  readonly userLevelAllowance: number;
};

export const PopupWithdrawProgress = ({
  userLevel,
  userLevelProgress,
  userLevelAllowance,
  className,
  ...props
}: Props) => {
  const progress = (userLevel * 100 + userLevelProgress) / userLevelAllowance;

  return (
    <div
      className={mergeClassNames(style.popupWithdrawProgress, className)}
      {...props}
    >
      <div className={style.levels}>
        <span>level 1</span>

        <span>level {userLevelAllowance}</span>
      </div>

      <ProgressBarComponent
        progressRadius="20px"
        progressColor="red"
        className={style.progress}
        progress={progress}
      />

      <p className={style.title}>
        You need to reach level {userLevelAllowance} to withdraw
      </p>
    </div>
  );
};
