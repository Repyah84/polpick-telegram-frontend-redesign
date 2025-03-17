import { useLocation, useNavigate } from "react-router-dom";
import { useState } from "react";
import { BuildTitle } from "./ui/title/BuildTitle";
import { useUserSkin } from "../../hooks/user-skin";
import { ButtonBigComponent } from "../../components/button-big/ButtonBig";
import { PolpickSpineAnimations } from "../../types/spine-animations/animations";
import { RouterSpinAnimation } from "../../types/spine-animations/router-state";
import { PolPickPages } from "../../types/pages.enum";
import { BuildLevelUpRewards } from "./ui/rewards/Rewards";
import { AstronautLevelUpWidget } from "../../widgets/astronaut-level-up/AstronautLevelUp";
import { AstronautAnimations } from "../../types/spine-animations/animations-type";

import style from "./BuildLevelUp.module.scss";

export const BuildLevelUpPage = () => {
  const navigate = useNavigate();

  const { state } = useLocation();

  const { userSkinCash, astronautCollect } = useUserSkin();

  const [animationState] = useState(state as RouterSpinAnimation | null);
  const [isPending, setIsPending] = useState(false);
  const [nextAnimation, setNextAnimation] =
    useState<null | AstronautAnimations>(null);
  const [readyToUpdate, setReadyToUpdate] = useState(false);

  const startAnimation = animationState?.isLanding
    ? PolpickSpineAnimations.LENDING
    : PolpickSpineAnimations.HAPPY_IDLE;

  const isMaxLevel =
    userSkinCash !== null &&
    userSkinCash.level === userSkinCash.maxLevel &&
    userSkinCash.maxLevelSkin === userSkinCash.skinLevel;

  const onButtonClick = () => {
    if (!readyToUpdate || isPending) {
      return;
    }

    if (userSkinCash && userSkinCash.hasUpgrade) {
      setIsPending(true);

      astronautCollect()
        .then((response) => {
          if (response === null || userSkinCash.level === userSkinCash.maxLevel) {
            return;
          }

          setNextAnimation("levelUp");
        })
        .finally(() => {
          setIsPending(false);
        });

      return;
    }

    navigate(`${PolPickPages.BUILD}/${PolPickPages.BUILD_UPGRADE}`);
  };

  const animationEnd = () => {
    setNextAnimation(null);
  };

  const isReadyToUpdate = () => {
    setReadyToUpdate(true);
  };

  return (
    <div className={style.buildLevelUpPage}>
      {userSkinCash && (
        <>
          <BuildTitle
            className={style.title}
            isMaxLevel={isMaxLevel}
            hasUpgrade={userSkinCash.hasUpgrade}
          />

          <div className={style.content}>
            <AstronautLevelUpWidget
              className={style.heroOne}
              addAnimation={nextAnimation}
              startAnimation={startAnimation}
              level={userSkinCash.level}
              skinLevel={userSkinCash.skinLevel}
              hasMaxLevel={userSkinCash.level === userSkinCash.maxLevel}
              animationEnd={animationEnd}
              isReadyToUpdate={isReadyToUpdate}
            />

            <BuildLevelUpRewards
              className={style.rewards}
              rewards={userSkinCash.levelRewards}
            />

            <div className={style.action}>
              <ButtonBigComponent
                disabled={!readyToUpdate}
                onClick={onButtonClick}
                buttonColor="accept"
                buttonContent={
                  <span>
                    {userSkinCash.hasUpgrade ? "collect" : "back to upgrade"}
                  </span>
                }
              />
            </div>
          </div>
        </>
      )}
    </div>
  );
};
