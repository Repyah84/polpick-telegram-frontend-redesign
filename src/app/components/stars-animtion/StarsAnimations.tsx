import { DetailedHTMLProps, HTMLAttributes } from "react";
import { mergeClassNames } from "../../libs/spinner/utils";

import style from "./StarsAnimations.module.scss";

type Props = DetailedHTMLProps<HTMLAttributes<HTMLDivElement>, HTMLDivElement>;

export const StarsAnimations = ({ className, ...props }: Props) => {
  return (
    <div
      className={mergeClassNames(style.StarsAnimations, className)}
      {...props}
    ></div>
  );
};
