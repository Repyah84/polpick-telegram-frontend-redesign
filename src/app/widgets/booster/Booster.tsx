import { DetailedHTMLProps, HTMLAttributes, ReactNode } from "react";
import { mergeClassNames } from "../../libs/spinner/utils";
import { TimerComponent } from "../../components/timer/Timer";

import style from "./Booster.module.scss";

type Props = DetailedHTMLProps<
  HTMLAttributes<HTMLDivElement>,
  HTMLDivElement
> & {
  readonly boosterImage: ReactNode;
  readonly boosterName: string;
  readonly boosterTime: number;
};
export const BoosterWidget = ({
  boosterImage,
  boosterName,
  boosterTime,
  className,
  ...props
}: Props) => {
  return (
    <div {...props} className={mergeClassNames(style.boosterWidget, className)}>
      <div className={style.imageContainer}>{boosterImage}</div>

      <div className={style.container}>
        <span className={style.boosterName}>{boosterName}</span>

        <TimerComponent run={true} time={boosterTime} />
      </div>
    </div>
  );
};
