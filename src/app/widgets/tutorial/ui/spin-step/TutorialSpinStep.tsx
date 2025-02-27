import { ButtonCommon } from "../../../../components/button-common/ButtonCommon";
import { useTutorial } from "../../../../hooks/tutorial";
import { TutorialBtnTitle } from "../btn-title/TutorialBtnTitle";
import { TutorialCard } from "../card/TutorialCard";

import style from "./TutorialSpinStep.module.scss";

export const TutorialSpinStep = () => {
  const { nextStep } = useTutorial();

  return (
    <TutorialCard
      tutorialCardTitle={
        <div>
          <span>Welcome to</span>
        </div>
      }
      tutorialCardContent={<div className={style.content}></div>}
      tutorialCardAction={
        <ButtonCommon
          onClick={nextStep}
          buttonColor="accept"
          buttonSize="md"
          className={style.btn}
        >
          <TutorialBtnTitle titleColor="primary">next</TutorialBtnTitle>
        </ButtonCommon>
      }
    />
  );
};
