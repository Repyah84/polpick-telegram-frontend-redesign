import { DetailedHTMLProps, HTMLAttributes } from "react";
import { mergeClassNames } from "../../../../libs/spinner/utils";
import { BoxComponent } from "../../../../components/box/Box";

import style from "./Badge.module.scss";

type Props = DetailedHTMLProps<
  HTMLAttributes<HTMLDivElement>,
  HTMLDivElement
> & {
  readonly value: number | string;
};

export const Badge = ({ value, className, ...props }: Props) => {
  return (
    <div className={mergeClassNames(style.badge, className)} {...props}>
      <BoxComponent
        className={style.box}
        boxColor="goldDarkBlue"
        boxContent={
          <div className={style.content}>
            <span>+{value}/hr</span>
          </div>
        }
      />
    </div>
  );
};
