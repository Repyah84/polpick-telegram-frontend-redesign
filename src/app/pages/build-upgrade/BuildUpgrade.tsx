import { ButtonBigComponent } from "../../components/button-big/ButtonBig";
import { EarnComponent } from "../../components/earn/Earn";
import { SkinWidget } from "../../widgets/skin/Skin";
import { BuildProgress } from "./ui/progress/BuildProgress";
import { useUserSkin } from "../../hooks/user-skin";
import { useNavigate } from "react-router-dom";
import { PolPickPages } from "../../types/pages.enum";
import { RouterSpinAnimation } from "../../types/spine-animations/router-state";

import style from "./BuildUpgrade.module.scss";

export const BuildUpgradePage = () => {
  const navigate = useNavigate();

  const {
    userSkin: { progress, level, maxLevelSkin, skinLevel },
    updateSkinLevel,
    updateUserSkin,
  } = useUserSkin();

  const onButtonClick = () => {
    if (maxLevelSkin === skinLevel) {
      return;
    }

    updateUserSkin({ progress: 100 });

    setTimeout(() => {
      updateSkinLevel();
    }, 200);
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
      <BuildProgress className={style.progress} progress={progress} />

      <div className={style.content}>
        <SkinWidget
          maxLevelSkin={maxLevelSkin}
          className={style.hero}
          level={level}
          skinLevel={skinLevel}
          offset={1.2}
          upgradeSkinLevelComplete={upgradeSkinLevelComplete}
        />

        <div className={style.action}>
          <ButtonBigComponent
            onClick={onButtonClick}
            buttonColor="accept"
            buttonContent={
              <div className={style.btnUpdateContent}>
                <span>Upgrade for</span>
                <EarnComponent className={style.earn} value={10} />K
              </div>
            }
          />
        </div>
      </div>
    </div>
  );
};
