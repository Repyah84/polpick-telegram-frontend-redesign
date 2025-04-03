import { DetailedHTMLProps, HTMLAttributes } from "react";
import { mergeClassNames } from "../../../../libs/spinner/utils";
import {
  BoxComponent,
  BoxComponentColor,
} from "../../../../components/box/Box";
import { QuestStatus } from "../../../../types/quest/quest-status.enum";

import style from "./Badge.module.scss";

const getBoxColor = (badgeType: QuestStatus): BoxComponentColor => {
  switch (badgeType) {
    case "error":
      return "redLight";
    case "validating":
      return "lightOrange";
    default:
      return "greenLight";
  }
};

interface BadgeProps
  extends DetailedHTMLProps<HTMLAttributes<HTMLDivElement>, HTMLDivElement> {
  readonly badgeType: QuestStatus;
}

export const Badge = ({
  badgeType,
  className,
  children,
  ...props
}: BadgeProps) => {
  const boxColor = getBoxColor(badgeType);

  return (
    <BoxComponent
      className={style.box}
      boxColor={boxColor}
      boxContent={
        <div
          has-type={badgeType}
          className={mergeClassNames(style.badge, className)}
          {...props}
        >
          {children}
        </div>
      }
    />
  );
};
