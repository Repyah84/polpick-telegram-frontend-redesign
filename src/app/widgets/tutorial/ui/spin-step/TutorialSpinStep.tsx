import { ButtonCommon } from "../../../../components/button-common/ButtonCommon";
import { TutorialBtnTitle } from "../btn-title/TutorialBtnTitle";
import { TutorialCard } from "../card/TutorialCard";

import style from "./TutorialSpinStep.module.scss";

export const TutorialSpinStep = () => {
  return (
    <TutorialCard
      tutorialCardTitle={
        <div>
          <span>Welcome to</span>
        </div>
      }
      tutorialCardContent={<div className={style.content}></div>}
      tutorialCardAction={
        <ButtonCommon buttonColor="secondary" buttonSize="md">
          <TutorialBtnTitle titleColor="primary">next</TutorialBtnTitle>
        </ButtonCommon>
      }
    />
  );
};
