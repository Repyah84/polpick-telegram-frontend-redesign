import { useLocation, useNavigate } from "react-router-dom";
import { useEffect, useRef, useState } from "react";
import { BuildTitle } from "./ui/title/BuildTitle";
import { useUserSkin } from "../../hooks/user-skin";
import { ButtonBigComponent } from "../../components/button-big/ButtonBig";
import { SkinWidget } from "../../widgets/skin/Skin";
import { PolpickSpineAnimations } from "../../types/spine-animations/animations";
import { RouterSpinAnimation } from "../../types/spine-animations/router-state";
import { PolPickPages } from "../../types/pages.enum";
import { BuildLevelUpRewards } from "./ui/rewards/Rewards";
import { ANIMATION_SOURCE_CONFIG } from "../build/AnimationSourceConfig";

import style from "./BuildLevelUp.module.scss";

export const BuildLevelUpPage = () => {
  const levelUpdate = useRef<ReturnType<typeof setTimeout> | null>(null);

  const navigate = useNavigate();

  const { state } = useLocation();

  const { bufferUserSkin: userSkin, astronautCollect } = useUserSkin();

  const [animationState] = useState(state as RouterSpinAnimation | null);
  const [isPending, setIsPending] = useState(false);
  const [isLevelUpdate, setIsLevelUpdate] = useState(false);
  const [nextLevel, setNextLevel] = useState(false);

  const startAnimation: PolpickSpineAnimations = animationState?.isLanding
    ? "landing"
    : userSkin?.hasUpgrade
    ? "happy_idle"
    : "idle";

  const isMaxLevel =
    userSkin !== null &&
    userSkin.level === userSkin.maxLevel &&
    userSkin.maxLevelSkin === userSkin.skinLevel;

  useEffect(() => {
    return () => {
      clearLevelUpdate();
    };
  }, []);

  const onButtonClick = () => {
    if (userSkin && userSkin.hasUpgrade && !isPending) {
      setIsPending(true);

      astronautCollect()
        .then(() => {
          if (userSkin.level < userSkin.maxLevel) {
            setIsLevelUpdate(true);

            updateLevel();
          }
        })
        .finally(() => {
          setIsPending(false);
        });

      return;
    }

    navigate(`${PolPickPages.BUILD}/${PolPickPages.BUILD_UPGRADE}`);
  };

  const clearLevelUpdate = () => {
    if (levelUpdate.current === null) {
      return;
    }

    clearTimeout(levelUpdate.current);

    levelUpdate.current = null;
  };

  const updateLevel = () => {
    clearLevelUpdate();

    levelUpdate.current = setTimeout(upgradeSkinLevelComplete, 3000);
  };

  const upgradeSkinLevelComplete = () => {
    setIsLevelUpdate(false);

    setNextLevel(true);
  };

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
            {!nextLevel && (
              <SkinWidget
                className={style.heroOne}
                source={ANIMATION_SOURCE_CONFIG[userSkin.level]}
                level={userSkin.level}
                skinLevel={userSkin.skinLevel}
                offset={1.7}
                startAnimation={startAnimation}
                loop={animationState === null || userSkin.skinLevel === 0}
                updateLevel={isLevelUpdate}
              />
            )}

            {userSkin.level < userSkin.maxLevel &&
              ANIMATION_SOURCE_CONFIG[userSkin.level + 1] && (
                <SkinWidget
                  className={style.heroTwo}
                  is-show={nextLevel.toString()}
                  source={ANIMATION_SOURCE_CONFIG[userSkin.level + 1]}
                  level={userSkin.level + 1}
                  skinLevel={0}
                  offset={1.7}
                  loop={true}
                />
              )}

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
