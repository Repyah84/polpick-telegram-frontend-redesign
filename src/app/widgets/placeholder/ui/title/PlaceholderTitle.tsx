import { DetailedHTMLProps, HTMLAttributes, ReactNode } from "react";
import { mergeClassNames } from "../../../../libs/spinner/utils";

import style from "./PlaceholderTitle.module.scss";

type Props = DetailedHTMLProps<
  HTMLAttributes<HTMLDivElement>,
  HTMLDivElement
> & {
  readonly asShadow?: boolean;
  readonly titlePrefix?: ReactNode;
  readonly titlePostFix?: ReactNode;
};

export const PlaceholderTitle = ({
  className,
  titlePrefix,
  titlePostFix,
  asShadow = false,
  ...props
}: Props) => {
  return (
    <div
      className={mergeClassNames(style.placeholderTitle, className)}
      {...props}
    >
      {titlePrefix}

      <span className={asShadow ? style.titleShadow : style.titlePart}>
        Lucky
      </span>

      <span className={asShadow ? style.titleShadow : style.titlePart}>
        Rocket
      </span>

      {titlePostFix}
    </div>
  );
};
