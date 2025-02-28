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
import { TutorialBooster } from "./ui/booster/TutorialBooster";
import { TutorialChestOpenStep } from "./ui/chest-open/TutorialChestOpenStep";
import { TutorialChestOpenResult } from "./ui/chest-open-result/TutorialChestOpenResult";

import { TutorialValidate } from "./ui/validate/TutorialValidate";
import { TutorialSuccess } from "./ui/success/TutorialSuccess";
import { TutorialFailed } from "./ui/failed/TutorialFailed";
import { TutorialSkip } from "./ui/skip/TutorialSkip";

import style from "./Tutorial.module.scss";

type Props = DetailedHTMLProps<HTMLAttributes<HTMLDivElement>, HTMLDivElement>;

const TUTORIAL_STEPS = [
  <TutorialSpinStep />, //       0
  <TutorialChestsStep />, //     1
  <TutorialEarnStep />, //       2
  <TutorialBuildStep />, //      3
  <TutorialStoreStep />, //      4
  <TutorialPredictStep />, //    5
  <TutorialSpinGameStep />, //   6
  <TutorialBoosters />, //       7
  <TutorialChestOpenStep />, //  8
  <TutorialChestOpenResult />, //9
  <TutorialValidate />, //      10
  <TutorialSuccess />, //       11
  <TutorialFailed />, //        12
  <TutorialSkip />, //          13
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

          <div
            is-show={(tutorialState === 7).toString()}
            className={style.boosterContainer}
          >
            <TutorialBooster className={style.booster} />
          </div>
        </div>
      </div>
    )
  );
};
