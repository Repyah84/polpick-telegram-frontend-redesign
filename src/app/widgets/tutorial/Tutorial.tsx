import { DetailedHTMLProps, HTMLAttributes, useEffect } from "react";
import { mergeClassNames } from "../../libs/spinner/utils";
import { TutorialSpinStep } from "./ui/spin-step/TutorialSpinStep";
import { TutorialChestsStep } from "./ui/chests-step/TutorialChestsStep";
import { TutorialBuildStep } from "./ui/build/TutorialBuildStep";
import { TutorialEarnStep } from "./ui/earn-step/TutorialEarnStep";
import { TutorialStoreStep } from "./ui/store/TutorialStoreStep";
import { TutorialPredictStep } from "./ui/predict/TutorialPredictStep";
import { TutorialBoosters } from "./ui/boosters/TutorialBoosters";
import { useTutorial } from "../../hooks/tutorial";
import { TutorialFooter } from "./ui/footer/TutorialFooter";
import { TutorialSpinGameStep } from "./ui/spin-game/TutorialSpinGameStep";
import { TutorialSlotButton } from "./ui/slot-btn/TutorialSlotButton";

import style from "./Tutorial.module.scss";

type Props = DetailedHTMLProps<HTMLAttributes<HTMLDivElement>, HTMLDivElement>;

const TUTORIAL_STEPS = [
  <TutorialSpinStep />,
  <TutorialChestsStep />,
  <TutorialEarnStep />,
  <TutorialBuildStep />,
  <TutorialStoreStep />,
  <TutorialPredictStep />,
  <TutorialSpinGameStep />,
  <TutorialBoosters />,
];

export const Tutorial = ({ className, ...props }: Props) => {
  const { tutorialState, updateState } = useTutorial();

  useEffect(() => {
    updateState(0);
  }, []);

  return (
    tutorialState !== null && (
      <div className={mergeClassNames(style.tutorial, className)} {...props}>
        <div className={style.overLay} />

        <div className={style.layout}>
          <div className={style.headerContainer}></div>

          <div className={style.steps}>
            {TUTORIAL_STEPS.map(
              (step, index) =>
                (tutorialState === index ||
                  tutorialState === index - 1 ||
                  tutorialState === index + 1) && (
                  <div
                    key={index}
                    has-step={
                      index < tutorialState
                        ? "out"
                        : index > tutorialState
                        ? "enter"
                        : "in"
                    }
                    className={style.stepContainer}
                  >
                    {step}
                  </div>
                )
            )}
          </div>

          <div className={style.footerContainer}>
            <TutorialFooter
              tutorialStep={tutorialState}
              className={style.navItems}
            />
          </div>

          <div
            is-show={(tutorialState === 6).toString()}
            className={style.slotBtnContainer}
          >
            <TutorialSlotButton />
          </div>
        </div>
      </div>
    )
  );
};
