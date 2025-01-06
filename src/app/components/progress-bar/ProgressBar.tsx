import { CSSProperties } from "react";

import style from "./ProgressBar.module.scss";

interface Props {
  readonly progress: number;
}

export const ProgressBarComponent = ({ progress }: Props) => {
  return (
    <div className={style.progressBar}>
      <div
        style={
          {
            "--polpick-progress-bar-value": `${progress}%`,
          } as CSSProperties
        }
        className={style.progress}
      ></div>
    </div>
  );
};
