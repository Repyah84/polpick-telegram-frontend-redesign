import { ButtonCommon } from "../../../../components/button-common/ButtonCommon";
import { useTutorial } from "../../../../hooks/tutorial";
import { TutorialBtnTitle } from "../btn-title/TutorialBtnTitle";
import { TutorialCard } from "../card/TutorialCard";
import { TutorialTitle } from "../title/TutorialTitle";

import image from "../../../../../assets/img/webp/tutorial/tutorial-build.webp";

import style from "./TutorialBuildStep.module.scss";

export const TutorialBuildStep = () => {
  const { nextStep } = useTutorial();

  return (
    <TutorialCard
      tutorialCardTitle={
        <div className={style.titleWrapper}>
          <TutorialTitle titleSize="S">
            Upgrade Your character to gain more real money!{" "}
          </TutorialTitle>

          <p>Lorem ipsum dolor sit amet consectetur.</p>

          <h3 className={style.subTitle}>get more</h3>
        </div>
      }
      tutorialCardContent={
        <div className={style.content}>
          <img src={image} className={style.image} />
        </div>
      }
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
      tutorialCardHost={<div className={style.bg} />}
    />
  );
};
