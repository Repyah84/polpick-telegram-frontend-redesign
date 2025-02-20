import { DetailedHTMLProps, HTMLAttributes } from "react";
import { mergeClassNames } from "../../../../libs/spinner/utils";

import style from "./BuildTitle.module.scss";

type Props = DetailedHTMLProps<
  HTMLAttributes<HTMLDivElement>,
  HTMLDivElement
> & {
  readonly hasUpgrade: boolean;
};

export const BuildTitle = ({ hasUpgrade, className, ...props }: Props) => {
  return (
    <div className={mergeClassNames(style.buildTitle, className)} {...props}>
      <h2>
        {hasUpgrade ? (
          <span>
            Congratulations! <br /> You have leveled up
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
