import { ButtonCommon } from "../../../../components/button-common/ButtonCommon";
import { useTutorial } from "../../../../hooks/tutorial";
import { TutorialBtnTitle } from "../btn-title/TutorialBtnTitle";
import { TutorialCard } from "../card/TutorialCard";
import { TutorialTitle } from "../title/TutorialTitle";

import style from "./TutorialBoosters.module.scss";

export const TutorialBoosters = () => {
  const { nextStep } = useTutorial();

  return (
    <TutorialCard
      tutorialCardTitle={
        <div>
          <TutorialTitle titleSize="S">
            Use Boosters to Elevate your chances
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
          <TutorialBtnTitle titleColor="primary">got it</TutorialBtnTitle>
        </ButtonCommon>
      }
    />
  );
};
