import { DetailedHTMLProps, HTMLAttributes, ReactNode } from "react";
import { mergeClassNames } from "../../../../libs/spinner/utils";

import style from "./TutorialCard.module.scss";

type Props = DetailedHTMLProps<
  HTMLAttributes<HTMLDivElement>,
  HTMLDivElement
> & {
  readonly tutorialCardTitle: ReactNode;
  readonly tutorialCardContent: ReactNode;
  readonly tutorialCardAction: ReactNode;
  readonly tutorialCardHost?: ReactNode;
};

export const TutorialCard = ({
  tutorialCardTitle,
  tutorialCardContent,
  tutorialCardAction,
  tutorialCardHost,
  className,
  ...props
}: Props) => {
  return (
    <div className={mergeClassNames(style.tutorialCard, className)} {...props}>
      {tutorialCardTitle}

      {tutorialCardContent}

      {tutorialCardAction}

      {tutorialCardHost}
    </div>
  );
};
