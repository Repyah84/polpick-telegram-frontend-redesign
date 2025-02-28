import { ButtonCommon } from "../../../../components/button-common/ButtonCommon";
import { useTutorial } from "../../../../hooks/tutorial";
import { TutorialBtnTitle } from "../btn-title/TutorialBtnTitle";
import { TutorialCard } from "../card/TutorialCard";
import { TutorialTitle } from "../title/TutorialTitle";

import image from "../../../../../assets/img/webp/tutorial/tutorial-failed.webp";

import style from "./TutorialFailed.module.scss";

export const TutorialFailed = () => {
  const { updateState } = useTutorial();

  const onBtnClick = () => {
    updateState(9);
  };

  const closeFn = () => {
    updateState(13);
  };

  return (
    <TutorialCard
      tutorialCardColor="secondary"
      closeFn={closeFn}
      tutorialCardTitle={
        <div>
          <TutorialTitle titleSize="L">
            Failed to <br /> complete the task!
          </TutorialTitle>

          <p>It seems that you should try again to claim your reward!</p>
        </div>
      }
      tutorialCardContent={
        <div className={style.content}>
          <img src={image} className={style.image} />
        </div>
      }
      tutorialCardAction={
        <ButtonCommon
          onClick={onBtnClick}
          buttonSize="md"
          buttonColor="accept"
          className={style.btn}
        >
          <TutorialBtnTitle titleColor="primary">Try Again</TutorialBtnTitle>
        </ButtonCommon>
      }
    />
  );
};
