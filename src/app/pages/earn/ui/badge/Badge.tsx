import { DetailedHTMLProps, HTMLAttributes } from "react";
import { mergeClassNames } from "../../../../libs/spinner/utils";
import { BoxComponent } from "../../../../components/box/Box";
import { QuestStatus } from "../../../../types/quest/quest-status.enum";

// import load from "../../../../../assets/img/svg/load.svg";

import style from "./Badge.module.scss";

export interface BadgeProps
  extends DetailedHTMLProps<HTMLAttributes<HTMLDivElement>, HTMLDivElement> {
  readonly badgeType: QuestStatus;
}

export const Badge = ({
  badgeType,
  className,
  children,
  ...props
}: BadgeProps) => {
  const boxColor = badgeType === "error" ? "redLight" : "greenLight";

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
          {/* {type === "pending" && <img src={load} alt="load" />} */}

          {children}
        </div>
      }
    />
  );
};
