import { DetailedHTMLProps, HTMLAttributes } from "react";
import { mergeClassNames } from "../../../../libs/spinner/utils";

import style from "./BuildTitle.module.scss";

type Props = DetailedHTMLProps<
  HTMLAttributes<HTMLDivElement>,
  HTMLDivElement
> & {
  readonly hasUpgrade: boolean;
  readonly isMaxLevel: boolean;
};

export const BuildTitle = ({
  hasUpgrade,
  isMaxLevel,
  className,
  ...props
}: Props) => {
  return (
    <div className={mergeClassNames(style.buildTitle, className)} {...props}>
      <h2 className={style.title}>
        {isMaxLevel && (
          <span>
            reached <br /> max level
          </span>
        )}

        {isMaxLevel ? (
          <></>
        ) : hasUpgrade ? (
          <span>
            Congratulations! <br /> You've leveled up
          </span>
        ) : (
          <span>
            unlocked <br />
            new outfit
          </span>
        )}
      </h2>
    </div>
  );
};
