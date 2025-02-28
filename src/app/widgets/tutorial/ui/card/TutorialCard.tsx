import { DetailedHTMLProps, HTMLAttributes, ReactNode } from "react";
import { mergeClassNames } from "../../../../libs/spinner/utils";
import { ButtonIconComponent } from "../../../../components/button-icon/ButtonIcon";

import cross from "../../../../../assets/img/svg/cross.svg";

import style from "./TutorialCard.module.scss";

type Props = DetailedHTMLProps<
  HTMLAttributes<HTMLDivElement>,
  HTMLDivElement
> & {
  readonly tutorialCardTitle: ReactNode;
  readonly tutorialCardContent: ReactNode;
  readonly tutorialCardAction: ReactNode;
  readonly tutorialCardHost?: ReactNode;
  readonly tutorialCardColor?: "primary" | "secondary";
  readonly closeFn?: () => void;
};

export const TutorialCard = ({
  tutorialCardTitle,
  tutorialCardContent,
  tutorialCardAction,
  tutorialCardHost,
  tutorialCardColor = "primary",
  className,
  closeFn,
  ...props
}: Props) => {
  return (
    <div
      has-color={tutorialCardColor}
      className={mergeClassNames(style.tutorialCard, className)}
      {...props}
    >
      {tutorialCardTitle}

      {tutorialCardContent}

      {tutorialCardAction}

      {tutorialCardHost}

      {closeFn && (
        <div className={style.buttonWrapper}>
          <ButtonIconComponent
            btnType="limpid"
            btnSize="content"
            onClick={closeFn}
          >
            <img width={25} height={25} src={cross} alt="cross" />
          </ButtonIconComponent>
        </div>
      )}
    </div>
  );
};
