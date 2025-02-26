import { ButtonCommon } from "../../../../components/button-common/ButtonCommon";
import { TutorialBtnTitle } from "../btn-title/TutorialBtnTitle";
import { TutorialCard } from "../card/TutorialCard";
import { TutorialTitle } from "../title/TutorialTitle";

import style from "./TutorialChestsStep.module.scss";

export const TutorialChestsStep = () => {
  return (
    <TutorialCard
      tutorialCardTitle={
        <div>
          <TutorialTitle titleSize="S">
            Buy chests with real money or reach top 3 and gain them!
          </TutorialTitle>

          <p>Lorem ipsum dolor sit amet consectetur.</p>
        </div>
      }
      tutorialCardContent={<div className={style.content}></div>}
      tutorialCardAction={
        <ButtonCommon buttonSize="md" buttonColor="secondary">
          <TutorialBtnTitle titleColor="primary">next</TutorialBtnTitle>
        </ButtonCommon>
      }
    />
  );
};
