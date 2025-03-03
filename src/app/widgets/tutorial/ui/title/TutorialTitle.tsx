import { DetailedHTMLProps, HTMLAttributes } from "react";
import { mergeClassNames } from "../../../../libs/spinner/utils";

import style from "./TutorialTitle.module.scss";

type Props = DetailedHTMLProps<
  HTMLAttributes<HTMLHeadingElement>,
  HTMLHeadingElement
> & {
  readonly titleSize: "S" | "L";
};

export const TutorialTitle = ({
  className,
  children,
  titleSize,
  ...props
}: Props) => {
  return (
    <h2
      has-size={titleSize}
      className={mergeClassNames(style.tutorialTitle, className)}
      {...props}
    >
      {children}
    </h2>
  );
};
