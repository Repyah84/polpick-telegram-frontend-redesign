import { DetailedHTMLProps, HTMLAttributes } from "react";
import { mergeClassNames } from "../../libs/spinner/utils";

import style from "./Tutorial.module.scss";

type Props = DetailedHTMLProps<HTMLAttributes<HTMLDivElement>, HTMLDivElement>;

export const Tutorial = ({ className, ...props }: Props) => {
  return (
    <div className={mergeClassNames(style.tutorial, className)} {...props}>
      <div className={style.overLay} />

      <div className={style.stepsContainer}></div>
    </div>
  );
};
