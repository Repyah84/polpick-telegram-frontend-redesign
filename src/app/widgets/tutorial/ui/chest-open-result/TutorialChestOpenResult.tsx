import { ButtonCommon } from "../../../../components/button-common/ButtonCommon";
import { TutorialBtnTitle } from "../btn-title/TutorialBtnTitle";
import { TutorialCard } from "../card/TutorialCard";
import { TutorialTitle } from "../title/TutorialTitle";

import style from "./TutorialChestOpenResult.module.scss";

export const TutorialChestOpenResult = () => {
  const onBtnClick = () => {};

  return (
    <TutorialCard
      tutorialCardTitle={
        <TutorialTitle titleSize="S">
          You’ve opened your first chest
        </TutorialTitle>
      }
      tutorialCardContent={<div className={style.content}></div>}
      tutorialCardAction={
        <ButtonCommon
          onClick={onBtnClick}
          buttonSize="md"
          buttonColor="accept"
          className={style.btn}
        >
          <TutorialBtnTitle titleColor="primary">
            Subscribe to claim
          </TutorialBtnTitle>
        </ButtonCommon>
      }
    />
  );
};
