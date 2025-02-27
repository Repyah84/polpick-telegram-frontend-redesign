import { ButtonCommon } from "../../../../components/button-common/ButtonCommon";
import { useTutorial } from "../../../../hooks/tutorial";
import { TutorialBtnTitle } from "../btn-title/TutorialBtnTitle";
import { TutorialCard } from "../card/TutorialCard";
import { TutorialTitle } from "../title/TutorialTitle";

import style from "./TutorialBuildStep.module.scss";

export const TutorialBuildStep = () => {
  const { nextStep } = useTutorial();

  return (
    <TutorialCard
      tutorialCardTitle={
        <div>
          <TutorialTitle titleSize="S">
            Upgrade Your character to gain more real money!{" "}
          </TutorialTitle>

          <p>Lorem ipsum dolor sit amet consectetur.</p>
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
