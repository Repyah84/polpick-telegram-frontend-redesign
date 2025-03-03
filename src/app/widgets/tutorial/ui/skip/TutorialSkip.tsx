import { ButtonCommon } from "../../../../components/button-common/ButtonCommon";
import { useTutorial } from "../../../../hooks/tutorial";
import { TutorialBtnTitle } from "../btn-title/TutorialBtnTitle";
import { TutorialCard } from "../card/TutorialCard";
import { TutorialTitle } from "../title/TutorialTitle";
import { SpinnerWidget } from "../../../spinner/Spinner";
import { useState } from "react";

import image from "../../../../../assets/img/webp/tutorial/tutorial-skip.webp";

import style from "./TutorialSkip.module.scss";

export const TutorialSkip = () => {
  const { updateState, tutorialComplete } = useTutorial();

  const [pending, setPending] = useState(false);

  const onBtnCancelClick = () => {
    updateState(12);
  };

  const onBtnConfirmClick = () => {
    if (pending) {
      return;
    }

    setPending(true);

    tutorialComplete().finally(() => {
      setPending(false);
    });
  };

  return (
    <TutorialCard
      tutorialCardColor="secondary"
      tutorialCardTitle={
        <div>
          <TutorialTitle titleSize="L">
            Are you sure that you want to skip the task?
          </TutorialTitle>

          <p>
            If you decide to skip this task you will{" "}
            <span className={style.textAccept}>LOSE</span>{" "}
            <span className={style.textAccept}>your WON BALANCE</span>!
          </p>
        </div>
      }
      tutorialCardContent={
        <div className={style.content}>
          <img src={image} className={style.image} />
        </div>
      }
      tutorialCardAction={
        <div className={style.action}>
          <ButtonCommon
            onClick={onBtnCancelClick}
            buttonSize="md"
            buttonColor="wrong"
            className={style.btn}
          >
            <TutorialBtnTitle titleColor="wrong">cancel</TutorialBtnTitle>
          </ButtonCommon>

          <ButtonCommon
            onClick={onBtnConfirmClick}
            buttonSize="md"
            buttonColor="accept"
            className={style.btn}
          >
            <TutorialBtnTitle titleColor="primary">confirm</TutorialBtnTitle>
          </ButtonCommon>
        </div>
      }
      tutorialCardHost={
        pending && <SpinnerWidget className={style.pendingContainer} />
      }
    />
  );
};
