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
  return (
    <div
      className={mergeClassNames(style.popupWithdrawProgress, className)}
      {...props}
    >
      <div className={style.levels}>
        <span>level{userLevel}</span>

        <span>level{userLevel + 1}</span>
      </div>

      <ProgressBarComponent
        progressRadius="20px"
        progressColor="red"
        className={style.progress}
        progress={userLevelProgress}
      />

      <p className={style.title}>
        You need to reach level {userLevelAllowance} to withdraw
      </p>
    </div>
  );
};
