import { ButtonCommon } from "../../../../components/button-common/ButtonCommon";
import { useTutorial } from "../../../../hooks/tutorial";
import { TutorialBtnTitle } from "../btn-title/TutorialBtnTitle";
import { TutorialCard } from "../card/TutorialCard";
import { TutorialTitle } from "../title/TutorialTitle";

import image from "../../../../../assets/img/webp/tutorial/tutorial-store.webp";

import style from "./TutorialStoreStep.module.scss";

export const TutorialStoreStep = () => {
  const { nextStep } = useTutorial();

  return (
    <TutorialCard
      tutorialCardTitle={
        <div className={style.titleWrapper}>
          <TutorialTitle titleSize="S">
            purchase upgrades and coin to unlock levels
          </TutorialTitle>

          <p>Buy your way into new cosmic challenges.</p>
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
      tutorialCardHost={<div className={style.bg}></div>}
    />
  );
};
