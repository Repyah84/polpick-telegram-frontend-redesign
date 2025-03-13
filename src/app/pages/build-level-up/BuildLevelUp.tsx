import { TrackEntry } from "@esotericsoftware/spine-player";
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
import { SpineEffectsWidget } from "../../widgets/spine-effects/SpineEffects";
import {
  ANIMATION_EFFECT_CONFIG,
  SpineAnimationEffectsData,
} from "../../configs/spine-effects";
import { useSpineAnimationSource } from "../../hooks/animation-source";
import { AnimationContextSourceProvider } from "../../providers/animation-source";
import { SPINE_ANIMATION_VIEWPORT_CONFIG } from "../../configs/spine-animation-viewport";

import style from "./BuildLevelUp.module.scss";

export const BuildLevelUpPage = () => {
  return (
    <AnimationContextSourceProvider>
      <BuildLevelUp />
    </AnimationContextSourceProvider>
  );
};

const BuildLevelUp = () => {
  const timerLevelUp = useRef<ReturnType<typeof setTimeout> | null>(null);
  const effectsTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const navigate = useNavigate();

  const { state } = useLocation();

  const { resource } = useSpineAnimationSource();

  const { bufferUserSkin: userSkin, astronautCollect } = useUserSkin();

  const [animationState] = useState(state as RouterSpinAnimation | null);

  const [isPending, setIsPending] = useState(false);
  const [isLevelUpdate, setIsLevelUpdate] =
    useState<PolpickSpineAnimations | null>(null);
  const [nextLevel, setNextLevel] = useState(false);
  const [effects, setEffects] = useState<SpineAnimationEffectsData>();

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
      clearEffectsTimer();
    };
  }, []);

  const onButtonClick = () => {
    if (userSkin && userSkin.hasUpgrade && !isPending) {
      setIsPending(true);

      astronautCollect()
        .then(() => {
          if (userSkin.level < userSkin.maxLevel) {
            setIsLevelUpdate("level up");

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
    if (timerLevelUp.current === null) {
      return;
    }

    clearTimeout(timerLevelUp.current);

    timerLevelUp.current = null;
  };

  const clearEffectsTimer = () => {
    if (effectsTimer.current === null) {
      return;
    }

    clearTimeout(effectsTimer.current);

    effectsTimer.current = null;
  };

  const updateLevel = () => {
    clearLevelUpdate();

    timerLevelUp.current = setTimeout(upgradeSkinLevelComplete, 1600);
  };

  const upgradeSkinLevelComplete = () => {
    setIsLevelUpdate(null);

    setNextLevel(true);
  };

  const animationStart = ({ animation }: TrackEntry) => {
    if (animation === null) {
      return;
    }

    const animationName = animation.name as PolpickSpineAnimations;

    if (animationName === "level up") {
      clearEffectsTimer();

      effectsTimer.current = setTimeout(() => {
        setEffects(ANIMATION_EFFECT_CONFIG["level up"]);
      }, 1200);
    }
  };

  const playerReady = () => {
    if (startAnimation === "landing") {
      clearEffectsTimer();

      effectsTimer.current = setTimeout(() => {
        setEffects(ANIMATION_EFFECT_CONFIG["landing"]);
      }, 600);
    }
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
            {resource.map((source, index) => (
              <SkinWidget
                sources={source}
                key={source.level}
                viewport={
                  index === 0
                    ? SPINE_ANIMATION_VIEWPORT_CONFIG[source.level]
                    : { padBottom: "-75%", padLeft: "50%", padRight: "50%" }
                }
                className={index === 0 ? style.heroOne : style.heroTwo}
                level={source.level}
                is-show={nextLevel.toString()}
                skinLevel={index === 0 ? userSkin.skinLevel : 0}
                offset={1.7}
                startAnimation={index === 0 ? startAnimation : "idle"}
                loop={
                  index === 0
                    ? animationState === null || userSkin.skinLevel === 0
                    : true
                }
                nextAnimation={index === 0 ? isLevelUpdate : null}
                animationStart={animationStart}
                spinePlayerReady={playerReady}
              />
            ))}

            <SpineEffectsWidget
              className={style.effects}
              offset={4}
              config={effects?.lending?.config}
            />

            <SpineEffectsWidget
              className={style.effects}
              offset={2.5}
              config={effects?.levelUp?.config}
            />

            <BuildLevelUpRewards
              className={style.rewards}
              rewards={userSkin.levelRewards}
            />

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
          </div>
        </>
      )}
    </div>
  );
};
