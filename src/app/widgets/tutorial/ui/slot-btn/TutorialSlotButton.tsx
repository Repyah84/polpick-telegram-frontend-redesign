import { DetailedHTMLProps, HTMLAttributes } from "react";
import { mergeClassNames } from "../../../../libs/spinner/utils";

import btnImage from "../../../../../assets/img/webp/slots-btn-tutorial.webp";

import style from "./TutorialSlotButton.module.scss";

type Props = DetailedHTMLProps<HTMLAttributes<HTMLDivElement>, HTMLDivElement>;

export const TutorialSlotButton = ({ className, ...props }: Props) => {
  return (
    <div
      className={mergeClassNames(style.tutorialSlotButton, className)}
      {...props}
    >
      <div className={style.btnContainer}>
        <img
          tutorial-element="slot-btn"
          className={style.image}
          src={btnImage}
        />
      </div>
    </div>
  );
};
