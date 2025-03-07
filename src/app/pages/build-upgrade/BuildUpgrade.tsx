import { useState } from "react";
import { ButtonBigComponent } from "../../components/button-big/ButtonBig";
import { EarnComponent } from "../../components/earn/Earn";
import { SkinWidget } from "../../widgets/skin/Skin";
import { BuildProgress } from "./ui/progress/BuildProgress";
import { useUserSkin } from "../../hooks/user-skin";
import { useNavigate } from "react-router-dom";
import { PolPickPages } from "../../types/pages.enum";
import { RouterSpinAnimation } from "../../types/spine-animations/router-state";
import { ANIMATION_SOURCE_CONFIG } from "../build/AnimationSourceConfig";

import style from "./BuildUpgrade.module.scss";

export const BuildUpgradePage = () => {
  const navigate = useNavigate();

  const [isPending, setIsPending] = useState(false);

  const { bufferUserSkin: userSkin, astronautUpgrade } = useUserSkin();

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

  return (
    <div className={style.buildUpgradePage}>
      {userSkin && (
        <>
          <BuildProgress
            className={style.progress}
            progress={userSkin.progress}
            nextStepInfo={userSkin.nextStepInfo}
          />

          <div className={style.content}>
            <SkinWidget
              source={ANIMATION_SOURCE_CONFIG[userSkin.level]}
              className={style.hero}
              level={userSkin.level}
              skinLevel={userSkin.skinLevel}
              offset={1.2}
              finalAnimation={
                userSkin.skinLevel === userSkin.maxLevelSkin ? "fly" : null
              }
              upgradeSkinLevelComplete={upgradeSkinLevelComplete}
            />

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
