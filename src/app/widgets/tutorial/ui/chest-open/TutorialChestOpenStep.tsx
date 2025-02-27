import { ButtonCommon } from "../../../../components/button-common/ButtonCommon";
import { usePopup } from "../../../../hooks/popup";
import { useTutorial } from "../../../../hooks/tutorial";
import { TutorialBtnTitle } from "../btn-title/TutorialBtnTitle";
import { TutorialCard } from "../card/TutorialCard";
import { TutorialTitle } from "../title/TutorialTitle";

import style from "./TutorialChestOpenStep.module.scss";

export const TutorialChestOpenStep = () => {
  const { openPopup } = usePopup();
  const { updateState } = useTutorial();

  const onOpenPopup = () => {
    updateState(-1);

    openPopup({ type: "tutorial-chest-open" });
  };

  return (
    <TutorialCard
      tutorialCardTitle={
        <div>
          <TutorialTitle titleSize="S">Congratulations!</TutorialTitle>

          <p>on completing the tutorial, here is a welcome bonus from us</p>
        </div>
      }
      tutorialCardContent={<div className={style.content}></div>}
      tutorialCardAction={
        <ButtonCommon
          onClick={onOpenPopup}
          buttonSize="md"
          buttonColor="accept"
          className={style.btn}
        >
          <TutorialBtnTitle titleColor="primary">Open Chest</TutorialBtnTitle>
        </ButtonCommon>
      }
    />
  );
};
