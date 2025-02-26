import { DetailedHTMLProps, HTMLAttributes } from "react";
import { mergeClassNames } from "../../../../libs/spinner/utils";

import style from "./TutorialBtnTitle.module.scss";

type Props = DetailedHTMLProps<
  HTMLAttributes<HTMLDivElement>,
  HTMLDivElement
> & {
  readonly titleColor: "primary" | "secondary";
};

export const TutorialBtnTitle = ({
  className,
  children,
  titleColor,
  ...props
}: Props) => {
  return (
    <span
      className={mergeClassNames(style.tutorialBtnTitle, className)}
      has-color={titleColor}
      {...props}
    >
      {children}
    </span>
  );
};
