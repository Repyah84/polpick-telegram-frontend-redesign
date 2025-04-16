import { ButtonCommon } from "../../../../components/button-common/ButtonCommon";
import { useTutorial } from "../../../../hooks/tutorial";
import { TutorialBtnTitle } from "../btn-title/TutorialBtnTitle";
import { TutorialCard } from "../card/TutorialCard";
import { PlaceholderTitle } from "../../../placeholder/ui/title/PlaceholderTitle";
import { useMetrics } from "../../../../hooks/metrics";

import image from "../../../../../assets/img/webp/tutorial/tutorial-welcome.webp";
import rocketImage from "../../../../../assets/img/webp/rocket-fly.webp";
import coinGroup from "../../../../../assets/img/webp/coin-group.webp";

import style from "./TutorialSpinStep.module.scss";

export const TutorialSpinStep = () => {
  const { nextStep } = useTutorial();

  useMetrics(
    {
      header: "Register User",
      data: {
        ["Register"]: "View",
      },
    },
    true
  );

  return (
    <TutorialCard
      tutorialCardTitle={
        <div className={style.titleWrapper}>
          <span className={style.text}>Welcome to</span>

          <div className={style.title}>
            <PlaceholderTitle
              className={style.own}
              titlePrefix={
                <img
                  src={coinGroup}
                  height={40}
                  className={style.coinGroupImage}
                />
              }
              titlePostFix={
                <img
                  src={rocketImage}
                  width={120}
                  className={style.rocketImage}
                />
              }
            />

            <PlaceholderTitle asShadow={true} className={style.shadow} />
          </div>

          <p className={style.description}>
            Your interstellar journey begins now. Are you ready, astronaut?
          </p>
        </div>
      }
      tutorialCardContent={
        <div className={style.content}>
          <img className={style.image} src={image} />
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
    />
  );
};
