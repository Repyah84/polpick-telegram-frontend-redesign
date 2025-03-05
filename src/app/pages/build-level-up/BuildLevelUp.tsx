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
  const [isPending, setIsPending] = useState(false);
  const { userSkin, astronautCollect } = useUserSkin();

  const startAnimation: PolpickSpineAnimations =
    animationState?.isLanding && userSkin?.hasUpgrade
      ? "landing"
      : "happy_idle";
  const isMaxLevel =
    userSkin?.level === userSkin?.maxLevel &&
    userSkin?.maxLevelSkin === userSkin?.skinLevel;

  const onButtonClick = () => {
    if (userSkin?.hasUpgrade && !isPending) {
      setIsPending(true);
      astronautCollect().finally(() => setIsPending(false));

      return;
    }

    navigate(`${PolPickPages.BUILD}/${PolPickPages.BUILD_UPGRADE}`);
  };

  const upgradeSkinLevelComplete = () => {};

  return (
    <div className={style.buildLevelUpPage}>
      {userSkin && (
        <>
          <BuildTitle
            className={style.title}
            isMaxLevel={isMaxLevel}
            hasUpgrade={userSkin.hasUpgrade}
          />

          <div className={style.content}>
            <SkinWidget
              maxLevelSkin={userSkin.maxLevelSkin}
              className={style.hero}
              level={userSkin.level}
              skinLevel={userSkin.skinLevel}
              offset={1.7}
              startAnimation={startAnimation}
              loop={
                animationState === null ||
                userSkin.skinLevel === 0 ||
                userSkin.skinLevel === userSkin.maxLevel
              }
              updateLevel={!userSkin.hasUpgrade}
              upgradeSkinLevelComplete={upgradeSkinLevelComplete}
            />

            <BuildLevelUpRewards
              className={style.rewards}
              rewards={userSkin.levelRewards}
            />

            {(!isMaxLevel || userSkin.hasUpgrade) && (
              <div className={style.action}>
                <ButtonBigComponent
                  onClick={onButtonClick}
                  buttonColor="accept"
                  buttonContent={
                    <span>
                      {userSkin.hasUpgrade ? "collect" : "back to upgrade"}
                    </span>
                  }
                />
              </div>
            )}
          </div>
        </>
      )}
    </div>
  );
};
