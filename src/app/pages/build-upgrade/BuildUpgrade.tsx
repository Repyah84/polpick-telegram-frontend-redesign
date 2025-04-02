import { TrackEntry } from "@esotericsoftware/spine-phaser";
import { ButtonBigComponent } from "../../components/button-big/ButtonBig";
import { EarnComponent } from "../../components/earn/Earn";
import { BuildProgress } from "./ui/progress/BuildProgress";
import { useUserSkin } from "../../hooks/user-skin";
import { useState } from "react";
import { AstronautWidget } from "../../widgets/astronaut/Astronaut";
import { AstronautAnimations } from "../../types/spine-animations/animations-type";
import { useNavigate } from "react-router-dom";
import { PolPickPages } from "../../types/pages.enum";
import { RouterSpinAnimation } from "../../types/spine-animations/router-state";
import { PolpickSpineAnimations } from "../../types/spine-animations/animations";

import bgImage from "../../../assets/img/webp/platform.webp?inline";

import style from "./BuildUpgrade.module.scss";

export const BuildUpgradePage = () => {
  const navigate = useNavigate();

  const { userSkinCash, astronautUpgrade } = useUserSkin();

  const [isPending, setIsPending] = useState(false);
  const [readyToUpdate, setReadyToUpdate] = useState(false);

  const [nextAnimation, setNextAnimation] =
    useState<null | AstronautAnimations>(null);

  const onButtonClick = () => {
    if (isPending || !readyToUpdate) {
      return;
    }

    setIsPending(true);

    astronautUpgrade()
      .then((astronaut) => {
        if (astronaut === null) {
          return;
        }

        let animation: AstronautAnimations = "upgrade";

        if (astronaut.skinLevel === astronaut.maxLevelSkin) {
          animation = "upgradeAnfFly";
        }

        setNextAnimation(animation);
      })
      .finally(() => {
        setIsPending(false);
      });
  };

  const upgradeSkinLevelComplete = () => {
    navigate(`${PolPickPages.BUILD}/${PolPickPages.BUILD_LEVEL_UP}`, {
      state: {
        isLanding: true,
      } satisfies RouterSpinAnimation,
    });
  };

  const animationComplete = (entry: TrackEntry) => {
    if (entry.animation === null) {
      return;
    }

    if (entry.animation.name === PolpickSpineAnimations.FLY) {
      upgradeSkinLevelComplete();
    }
  };

  const animationEnd = () => {
    setNextAnimation(null);
  };

  const isReadyToUpdate = () => {
    setReadyToUpdate(true);
  };

  return (
    <div className={style.buildUpgradePage}>
      {userSkinCash && (
        <>
          <BuildProgress
            className={style.progress}
            progress={userSkinCash.progress}
            nextStepInfo={userSkinCash.nextStepInfo}
            maxLevel={userSkinCash.maxLevel === userSkinCash.level}
            level={userSkinCash.level}
          />

          <div className={style.content}>
            <img src={bgImage} className={style.bgImage} />

            <AstronautWidget
              level={userSkinCash.level}
              skinLevel={userSkinCash.skinLevel}
              addAnimation={nextAnimation}
              className={style.hero}
              animationEnd={animationEnd}
              animationComplete={animationComplete}
              isReadyToUpdate={isReadyToUpdate}
            />

            {userSkinCash.nextStepInfo && (
              <div className={style.action}>
                <ButtonBigComponent
                  onClick={onButtonClick}
                  buttonColor="accept"
                  buttonContent={
                    <div className={style.btnUpdateContent}>
                      <span>Upgrade for</span>
                      <EarnComponent
                        className={style.earn}
                        value={userSkinCash.nextStepInfo.upgradePrice / 1000}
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
