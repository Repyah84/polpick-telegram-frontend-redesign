import { ButtonCommon } from "../../../../components/button-common/ButtonCommon";
import { useTutorial } from "../../../../hooks/tutorial";
import { TutorialBtnTitle } from "../btn-title/TutorialBtnTitle";
import { TutorialCard } from "../card/TutorialCard";
import { TutorialTitle } from "../title/TutorialTitle";
import { useState } from "react";
import { SpinnerWidget } from "../../../spinner/Spinner";

import image from "../../../../../assets/img/webp/tutorial/tutorial-claim.webp";

import style from "./TutorialSuccess.module.scss";

export const TutorialSuccess = () => {
  const { tutorialComplete } = useTutorial();

  const [pending, setPending] = useState(false);

  const onBtnClick = () => {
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
      tutorialCardTitle={
        <div>
          <TutorialTitle titleSize="L">Success?</TutorialTitle>

          <div className={style.subtitle}>
            Your reward is: <span className={style.accept}>1$</span>
          </div>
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
          <TutorialBtnTitle titleColor="primary">claim 1$</TutorialBtnTitle>
        </ButtonCommon>
      }
      tutorialCardHost={
        <>
          <div className={style.bg} />

          {pending && <SpinnerWidget className={style.pendingContainer} />}
        </>
      }
    />
  );
};
