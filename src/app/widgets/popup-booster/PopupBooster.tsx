import { DetailedHTMLProps, HTMLAttributes, ReactNode } from "react";
import { mergeClassNames } from "../../libs/spinner/utils";
import { PopupBoosterTimer } from "./ui/Timer";

import remarkIcon from "../../../assets/img/svg/remark.svg";

import style from "./PopupBooster.module.scss";

export interface PopupBoosterData {
  readonly boosterTitle: string | ReactNode;
  readonly boosterDescription: string;
  readonly boosterTimer: number;
  readonly boosterRemark: string;
}

type Props = DetailedHTMLProps<
  HTMLAttributes<HTMLDivElement>,
  HTMLDivElement
> & {
  readonly boosterImage: ReactNode;
  readonly boosterContent: ReactNode;
  readonly boosterAction?: ReactNode;
} & PopupBoosterData;

export const PopupBooster = ({
  boosterImage,
  boosterContent,
  boosterTitle,
  boosterDescription,
  boosterTimer,
  boosterRemark,
  boosterAction = null,
  className,
  ...props
}: Props) => {
  return (
    <div {...props} className={mergeClassNames(style.popupBooster, className)}>
      {boosterImage}

      <h2 className={style.boosterTitle}>{boosterTitle}</h2>

      <p className={style.boosterDescription}>{boosterDescription}</p>

      {boosterContent}

      <PopupBoosterTimer value={boosterTimer} />

      <div className={style.boosterRemarkContainer}>
        <img width={16} height={16} src={remarkIcon} alt="Remark" />

        <p className={style.boosterRemark}>{boosterRemark}</p>
      </div>

      {boosterAction}
    </div>
  );
};
