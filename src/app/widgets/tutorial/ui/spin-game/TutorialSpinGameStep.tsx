import { CSSProperties, useEffect, useRef, useState } from "react";
import { ButtonCommon } from "../../../../components/button-common/ButtonCommon";
import { useTutorial } from "../../../../hooks/tutorial";
import { TutorialBtnTitle } from "../btn-title/TutorialBtnTitle";
import { TutorialCard } from "../card/TutorialCard";
import { TutorialTitle } from "../title/TutorialTitle";

import image from "../../../../../assets/img/webp/tutorial/tutorial-slot-game.webp";

import style from "./TutorialSpinGameStep.module.scss";

export const TutorialSpinGameStep = () => {
  const cardRef = useRef<HTMLDivElement | null>(null);

  const { nextStep } = useTutorial();

  const [offset, setOffset] = useState(0);

  useEffect(() => {
    const element = document.querySelector('[tutorial-element="slot-btn"]');

    if (element === null || cardRef.current === null) {
      return;
    }

    const cardRect = cardRef.current.getBoundingClientRect();
    const btnRect = element.getBoundingClientRect();

    const offset = cardRect.bottom - btnRect.top + 20;

    if (offset <= 0) {
      return;
    }

    setOffset(offset);
  }, []);

  return (
    <div
      style={
        {
          "--polpick-tutorial-card-offset": `-${offset}px`,
        } as CSSProperties
      }
      ref={cardRef}
      className={style.wrapper}
    >
      <TutorialCard
        tutorialCardTitle={
          <div>
            <TutorialTitle className={style.title} titleSize="S">
              Spin and let the luck be with you
            </TutorialTitle>

            <p>Lorem ipsum dolor sit amet consectetur.</p>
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
    </div>
  );
};
