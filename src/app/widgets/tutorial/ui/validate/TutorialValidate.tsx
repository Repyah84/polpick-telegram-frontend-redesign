import { ButtonCommon } from "../../../../components/button-common/ButtonCommon";
import { useTutorial } from "../../../../hooks/tutorial";
import { TutorialBtnTitle } from "../btn-title/TutorialBtnTitle";
import { TutorialCard } from "../card/TutorialCard";
import { TutorialTitle } from "../title/TutorialTitle";
import { useState } from "react";
import { SpinnerWidget } from "../../../spinner/Spinner";

import image from "../../../../../assets/img/webp/tutorial/tutorial-validate.webp";

import style from "./TutorialValidate.module.scss";

export const TutorialValidate = () => {
  const { nextStep, updateState, subscriptionVerify } = useTutorial();

  const [pending, setPending] = useState(false);

  const onBtnClick = () => {
    if (pending) {
      return;
    }

    setPending(true);

    subscriptionVerify()
      .then((response) => {
        if (response === null || !response.isSubscribed) {
          updateState(12);

          return;
        }

        nextStep();
      })
      .finally(() => {
        setPending(false);
      });
  };

  return (
    <TutorialCard
      tutorialCardTitle={
        <TutorialTitle titleSize="L">
          Confirm your <br /> subscription
        </TutorialTitle>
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
          buttonColor="watch"
          className={style.btn}
        >
          <TutorialBtnTitle titleColor="secondary">Validate</TutorialBtnTitle>
        </ButtonCommon>
      }
      tutorialCardHost={
        pending && <SpinnerWidget className={style.pendingContainer} />
      }
    />
  );
};
