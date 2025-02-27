import { DetailedHTMLProps, HTMLAttributes } from "react";
import { BoosterWidget } from "../../../booster/Booster";
import { getBoosterImage } from "../../../booster/utils/GetBoosterImage";
import { mergeClassNames } from "../../../../libs/spinner/utils";

import style from "./TutorialBooster.module.scss";

type Props = DetailedHTMLProps<HTMLAttributes<HTMLDivElement>, HTMLDivElement>;

export const TutorialBooster = ({ className, ...props }: Props) => {
  return (
    <div
      className={mergeClassNames(style.tutorialBooster, className)}
      {...props}
    >
      <BoosterWidget
        key={1}
        boosterImage={<img {...getBoosterImage("autopilot")} />}
        boosterName="Auto Pilot"
        boosterTime={1000000}
        className={style.booster}
        tutorial-element="booster"
      />
    </div>
  );
};
