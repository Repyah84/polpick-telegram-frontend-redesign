import { DetailedHTMLProps, HTMLAttributes, ReactNode } from "react";
import { mergeClassNames } from "../../libs/spinner/utils";
import { TimerComponent } from "../../components/timer/Timer";
import { OrionComponent } from "../../components/orion/Orion";

import blur from "../../../assets/img/svg/blur-blue.svg";

import style from "./Booster.module.scss";

type Props = DetailedHTMLProps<
  HTMLAttributes<HTMLDivElement>,
  HTMLDivElement
> & {
  readonly boosterImage: ReactNode;
  readonly boosterName: string;
  readonly boosterTime: number;
  readonly timeOverHandler?: () => void;
};

export const BoosterWidget = ({
  boosterImage,
  boosterName,
  boosterTime,
  className,
  timeOverHandler,
  ...props
}: Props) => {
  return (
    <div {...props} className={mergeClassNames(style.boosterWidget, className)}>
      <img className={style.blur} src={blur} />

      <OrionComponent
        orionColor="white"
        orionType="sm"
        className={style.orion}
      />

      <div className={style.imageContainer}>{boosterImage}</div>

      <div className={style.container}>
        <span className={style.boosterName}>{boosterName}</span>

        <TimerComponent
          run={true}
          time={boosterTime}
          timerOver={timeOverHandler}
        />
      </div>
    </div>
  );
};
