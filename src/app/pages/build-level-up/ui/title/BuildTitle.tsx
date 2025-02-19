import { DetailedHTMLProps, HTMLAttributes } from "react";
import { mergeClassNames } from "../../../../libs/spinner/utils";

import style from "./BuildTitle.module.scss";

type Props = DetailedHTMLProps<HTMLAttributes<HTMLDivElement>, HTMLDivElement>;

export const BuildTitle = ({ className, ...props }: Props) => {
  return (
    <div className={mergeClassNames(style.buildTitle, className)} {...props}>
      <h2>
        Congratulations! <br /> You've leveled up
      </h2>
    </div>
  );
};
