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
          } as React.CSSProperties
        }
        className={style.progress}
      ></div>
    </div>
  );
};
