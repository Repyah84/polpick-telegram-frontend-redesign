import { ButtonCommon } from "../../../../components/button-common/ButtonCommon";
import { TutorialBtnTitle } from "../btn-title/TutorialBtnTitle";
import { TutorialCard } from "../card/TutorialCard";
import { TutorialTitle } from "../title/TutorialTitle";
import { useTutorial } from "../../../../hooks/tutorial";
import { useTelegramSdk } from "../../../../hooks/telegramSdk";
import { TG_URL } from "../../../../const/tg-url";

import image from "../../../../../assets/img/webp/tutorial/tutorial-open-chest-result.webp";

import style from "./TutorialChestOpenResult.module.scss";

export const TutorialChestOpenResult = () => {
  const { openTelegramLink } = useTelegramSdk();

  const { userData, nextStep } = useTutorial();

  const onBtnClick = () => {
    nextStep();

    openTelegramLink(TG_URL);
  };

  return (
    <TutorialCard
      tutorialCardTitle={
        <TutorialTitle className={style.title} titleSize="L">
          You’ve opened your first chest
        </TutorialTitle>
      }
      tutorialCardContent={
        <div className={style.content}>
          <div className={style.imageContainer}>
            <img src={image} className={style.image} />
          </div>

          <div className={style.subtitle}>
            Your reward is:{" "}
            <span className={style.accept}>
              {userData?.completedTutorialReward}$
            </span>
          </div>

          <p>To Claim Reward you need to join our Telegram</p>
        </div>
      }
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
