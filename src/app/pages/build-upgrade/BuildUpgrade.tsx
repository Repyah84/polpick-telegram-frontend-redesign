import { TrackEntry } from "@esotericsoftware/spine-player";
import { useEffect, useRef, useState } from "react";
import { ButtonBigComponent } from "../../components/button-big/ButtonBig";
import { EarnComponent } from "../../components/earn/Earn";
import { SkinWidget } from "../../widgets/skin/Skin";
import { BuildProgress } from "./ui/progress/BuildProgress";
import { useUserSkin } from "../../hooks/user-skin";
import { useNavigate } from "react-router-dom";
import { PolPickPages } from "../../types/pages.enum";
import { RouterSpinAnimation } from "../../types/spine-animations/router-state";
import { SpineEffectsWidget } from "../../widgets/spine-effects/SpineEffects";
import { PolpickSpineAnimations } from "../../types/spine-animations/animations";
import {
  ANIMATION_UPDATE_SKINS_EFFECTS_CONFIG,
  SpineAnimationEffectsData,
} from "../../configs/spine-effects";
import { SKIN_LEVEL_UPGRADE_CONFIG } from "../../configs/spine-skin-level-upgrade";
import { Astronaut } from "../../types/astronaut/astronaut";
import { useSpineAnimationSource } from "../../hooks/animation-source";
import { AnimationContextSourceProvider } from "../../providers/animation-source";

import style from "./BuildUpgrade.module.scss";

export const BuildUpgradePage = () => {
  return (
    <AnimationContextSourceProvider>
      <BuildUpgrade />
    </AnimationContextSourceProvider>
  );
};

const BuildUpgrade = () => {
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const timerUpdate = useRef<ReturnType<typeof setTimeout> | null>(null);
  const userSkinData = useRef<Astronaut | null>(null);

  const { resource } = useSpineAnimationSource();

  const navigate = useNavigate();

  const { bufferUserSkin: userSkin, astronautUpgrade } = useUserSkin();

  const [isPending, setIsPending] = useState(false);
  const [effects, setEffects] = useState<SpineAnimationEffectsData>();
  const [finalAnimation, setFinalAnimation] =
    useState<PolpickSpineAnimations | null>(null);

  useEffect(() => {
    userSkinData.current = userSkin;

    return () => {
      setEffects(undefined);

      clearTimer();
      clearTimerUpdate();
    };
  }, [userSkin]);

  const onButtonClick = () => {
    if (isPending) {
      return;
    }

    setIsPending(true);

    astronautUpgrade().finally(() => setIsPending(false));
  };

  const upgradeSkinLevelComplete = () => {
    navigate(`${PolPickPages.BUILD}/${PolPickPages.BUILD_LEVEL_UP}`, {
      state: {
        isLanding: true,
      } satisfies RouterSpinAnimation,
    });
  };

  const animationComplete = (event: TrackEntry) => {
    const { animation } = event;

    if (animation === null) {
      return;
    }

    const animationName = animation.name as PolpickSpineAnimations;

    if (animationName === "upgrade" && userSkinData.current !== null) {
      clearTimer();

      const { level, skinLevel } = userSkinData.current;

      const currentSkin = SKIN_LEVEL_UPGRADE_CONFIG[level][skinLevel];

      setEffects(ANIMATION_UPDATE_SKINS_EFFECTS_CONFIG[currentSkin]);

      timer.current = setTimeout(() => {
        setEffects(undefined);

        if (
          userSkinData.current !== null &&
          userSkinData.current.skinLevel === userSkinData.current.maxLevelSkin
        ) {
          setFinalAnimation("fly");
        }
      }, 3690);
    }

    if (animationName === "fly") {
      upgradeSkinLevelComplete();
    }
  };

  const animationStart = (event: TrackEntry) => {
    const { animation } = event;

    if (animation === null) {
      return;
    }
  };

  const clearTimer = () => {
    if (timer.current === null) {
      return;
    }

    clearTimeout(timer.current);

    timer.current = null;
  };

  const clearTimerUpdate = () => {
    if (timerUpdate.current === null) {
      return;
    }

    clearTimeout(timerUpdate.current);

    timerUpdate.current = null;
  };

  return (
    <div className={style.buildUpgradePage}>
      {userSkin && (
        <>
          <BuildProgress
            className={style.progress}
            progress={userSkin.progress}
            nextStepInfo={userSkin.nextStepInfo}
            maxLevel={userSkin.maxLevel === userSkin.level}
          />

          <div className={style.content}>
            {resource.map(
              (sources) =>
                sources.level === userSkin.level && (
                  <SkinWidget
                    key={sources.level}
                    sources={sources}
                    className={style.hero}
                    level={userSkin.level}
                    skinLevel={userSkin.skinLevel}
                    offset={1.2}
                    nextAnimation={finalAnimation}
                    animationComplete={animationComplete}
                    animationStart={animationStart}
                  />
                )
            )}

            {effects?.upgrade && (
              <SpineEffectsWidget
                className={style.heroUpgrade}
                offset={2}
                config={effects.upgrade.config}
              />
            )}

            {effects?.starFris && (
              <SpineEffectsWidget
                className={style.heroUpgrade}
                offset={effects.starFris.size}
                config={effects.starFris.config}
              />
            )}

            {effects?.starSecond && (
              <SpineEffectsWidget
                className={style.heroUpgrade}
                offset={effects.starSecond.size}
                config={effects.starSecond.config}
              />
            )}

            {userSkin.nextStepInfo && (
              <div className={style.action}>
                <ButtonBigComponent
                  onClick={onButtonClick}
                  buttonColor="accept"
                  buttonContent={
                    <div className={style.btnUpdateContent}>
                      <span>Upgrade for</span>
                      <EarnComponent
                        className={style.earn}
                        value={userSkin.nextStepInfo.upgradePrice / 1000}
                      />
                      K
                    </div>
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
