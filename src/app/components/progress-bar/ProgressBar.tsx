import { DetailedHTMLProps, HTMLAttributes } from "react";
import { mergeClassNames } from "../../libs/spinner/utils";

import style from "./ProgressBar.module.scss";

export type ProgressBarColor =
  | "default"
  | "primary"
  | "secondary"
  | "accept"
  | "grey"
  | "green";

interface Props
  extends DetailedHTMLProps<HTMLAttributes<HTMLDivElement>, HTMLDivElement> {
  readonly progress: number;
  readonly progressColor?: ProgressBarColor;
  readonly progressRadius?: string;
}

export const ProgressBarComponent = ({
  progress,
  progressColor = "default",
  progressRadius = "6px",
  children,
  className,
  ...props
}: Props) => {
  return (
    <div
      has-color={progressColor}
      className={mergeClassNames(style.progressBar, className)}
      {...props}
    >
      <div
        style={
          {
            "--polpick-progress-bar-value": `${progress}%`,
            "--polpick-progress-bar-br": progressRadius,
          } as React.CSSProperties
        }
        className={style.progress}
      />

      {children && <div className={style.content}>{children}</div>}
    </div>
  );
};
