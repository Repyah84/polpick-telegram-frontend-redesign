import { DetailedHTMLProps, HTMLAttributes } from "react";
import { mergeClassNames } from "../../../../libs/spinner/utils";
import { NavItem } from "../../../nav-bar/ui/nav-item/NavItem";
import { NAVIGATION } from "../../../nav-bar/ui/nav-items/NavItemsLinks";
import { TutorialFooterNavItems } from "../top-nav-items/TutorialFooterTopNavItems";
import { PolPickPages } from "../../../../types/pages.enum";

import style from "./TutorialFooter.module.scss";

const TUTORIAL_STEP_ADAPTER: { [key: string]: number } = {
  [`/${PolPickPages.CHESTS}`]: 1,
  [`/${PolPickPages.EARN}`]: 2,
  [`/${PolPickPages.BUILD}`]: 3,
  [`/${PolPickPages.STORE}`]: 4,
};

type Props = DetailedHTMLProps<
  HTMLAttributes<HTMLDivElement>,
  HTMLDivElement
> & {
  readonly tutorialStep: number;
};

export const TutorialFooter = ({
  className,
  tutorialStep,
  ...props
}: Props) => {
  const onNavItemClick = (
    e: React.MouseEvent<HTMLAnchorElement, MouseEvent>
  ) => {
    e.stopPropagation();
  };

  return (
    <div
      className={mergeClassNames(style.tutorialFooter, className)}
      {...props}
    >
      {NAVIGATION.map(
        ({ link, title, image }) =>
          TUTORIAL_STEP_ADAPTER[link] === tutorialStep && (
            <NavItem
              key={link}
              has-position={tutorialStep}
              href={link}
              linkTitle={title}
              linkImage={image}
              className={style.link}
              isActive={true}
              onClick={onNavItemClick}
            />
          )
      )}

      {tutorialStep === 5 && (
        <TutorialFooterNavItems className={style.elementCenterContainer} />
      )}
    </div>
  );
};
