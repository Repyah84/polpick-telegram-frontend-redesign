import { useLocation, useNavigate } from "react-router-dom";
import { useState } from "react";
import { BuildTitle } from "./ui/title/BuildTitle";
import { useUserSkin } from "../../hooks/user-skin";
import { ButtonBigComponent } from "../../components/button-big/ButtonBig";
import { SkinWidget } from "../../widgets/skin/Skin";
import { PolpickSpineAnimations } from "../../types/spine-animations/animations";
import { RouterSpinAnimation } from "../../types/spine-animations/router-state";
import { PolPickPages } from "../../types/pages.enum";
import { BuildLevelUpRewards } from "./ui/rewards/Rewards";

import style from "./BuildLevelUp.module.scss";

export const BuildLevelUpPage = () => {
  const navigate = useNavigate();

  const { state } = useLocation();
  const [animationState] = useState(state as RouterSpinAnimation | null);

  const {
    userSkin: { hasUpgrade, level, maxLevelSkin, skinLevel, rewards },
    updateLevel,
    collectReward,
  } = useUserSkin();

  const startAnimation: PolpickSpineAnimations =
    animationState?.isLanding && hasUpgrade ? "landing" : "happy_idle";

  const onButtonClick = () => {
    if (hasUpgrade) {
      collectReward();

      return;
    }

    navigate(`${PolPickPages.BUILD}/${PolPickPages.BUILD_UPGRADE}`);
  };

  const upgradeSkinLevelComplete = () => {
    updateLevel();
  };

  return (
    <div className={style.buildLevelUpPage}>
      <BuildTitle className={style.title} hasUpgrade={hasUpgrade} />

      <div className={style.content}>
        <SkinWidget
          maxLevelSkin={maxLevelSkin}
          className={style.hero}
          level={level}
          skinLevel={skinLevel}
          offset={1.7}
          startAnimation={startAnimation}
          loop={animationState === null || skinLevel === 1}
          updateLevel={!hasUpgrade}
          upgradeSkinLevelComplete={upgradeSkinLevelComplete}
        />

        <BuildLevelUpRewards className={style.rewards} rewards={rewards} />

        <div className={style.action}>
          <ButtonBigComponent
            onClick={onButtonClick}
            buttonColor="accept"
            buttonContent={
              <span>{hasUpgrade ? "collect" : "back to upgrade"}</span>
            }
          />
        </div>
      </div>
    </div>
  );
};
