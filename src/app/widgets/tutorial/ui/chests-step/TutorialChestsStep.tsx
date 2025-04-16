import { ButtonCommon } from "../../../../components/button-common/ButtonCommon";
import { useTutorial } from "../../../../hooks/tutorial";
import { TutorialBtnTitle } from "../btn-title/TutorialBtnTitle";
import { TutorialCard } from "../card/TutorialCard";
import { TutorialTitle } from "../title/TutorialTitle";

import image from "../../../../../assets/img/webp/tutorial/tutorial-chests.webp";

import style from "./TutorialChestsStep.module.scss";

export const TutorialChestsStep = () => {
  const { nextStep } = useTutorial();

  return (
    <TutorialCard
      tutorialCardTitle={
        <div className={style.titleWrapper}>
          <TutorialTitle titleSize="S">
            Buy chests with real money or reach top 3 and gain them!
          </TutorialTitle>

          <p className={style.description}>
            Top the leaderboard or buy your way to interstellar rewards.
          </p>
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
          buttonSize="md"
          buttonColor="accept"
          className={style.btn}
        >
          <TutorialBtnTitle titleColor="primary">next</TutorialBtnTitle>
        </ButtonCommon>
      }
    />
  );
};
