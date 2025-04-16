import { CSSProperties, useEffect, useRef, useState } from "react";
import { ButtonCommon } from "../../../../components/button-common/ButtonCommon";
import { useTutorial } from "../../../../hooks/tutorial";
import { TutorialBtnTitle } from "../btn-title/TutorialBtnTitle";
import { TutorialCard } from "../card/TutorialCard";
import { TutorialTitle } from "../title/TutorialTitle";

import image from "../../../../../assets/img/webp/tutorial/tutorial-booster.webp";

import style from "./TutorialBoosters.module.scss";

export const TutorialBoosters = () => {
  const cardRef = useRef<HTMLDivElement | null>(null);

  const { nextStep } = useTutorial();

  const [offset, setOffset] = useState(0);

  useEffect(() => {
    const element = document.querySelector('[tutorial-element="booster"]');

    if (element === null || cardRef.current === null) {
      return;
    }

    const cardRect = cardRef.current.getBoundingClientRect();
    const boosterRect = element.getBoundingClientRect();

    const offset = boosterRect.bottom + 20 - cardRect.top;

    if (offset <= 0) {
      return;
    }

    setOffset(offset);
  }, []);

  return (
    <div
      className={style.cardWrapper}
      ref={cardRef}
      style={
        {
          "--polpick-tutorial-card-offset": `${offset}px`,
        } as CSSProperties
      }
    >
      <TutorialCard
        tutorialCardTitle={
          <div className={style.titleWrapper}>
            <TutorialTitle titleSize="S">
              Use Boosters to Elevate your chances
            </TutorialTitle>

            <p>Elevate your mission, amplify your fortune.</p>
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
            <TutorialBtnTitle titleColor="primary">got it</TutorialBtnTitle>
          </ButtonCommon>
        }
        tutorialCardHost={<div className={style.bg} />}
      />
    </div>
  );
};
