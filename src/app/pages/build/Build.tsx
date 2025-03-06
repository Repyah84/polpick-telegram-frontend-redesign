import { useEffect } from "react";
import { VewTransition } from "../../widgets/view-transition/ViewTransition";
import { useUserSkin } from "../../hooks/user-skin";
import { useNavigate } from "react-router-dom";
import { PolPickPages } from "../../types/pages.enum";
import { SkinContext } from "../../contexts/skin";
import { getAstronaut } from "../../api/astronaut/get-astronaut";

import style from "./Build.module.scss";

const BuildPageContent = () => {
  const navigate = useNavigate();

  const { setUserSkin } = useUserSkin();

  useEffect(() => {
    getAstronaut().then((astronaut) => {
      if (astronaut !== null) {
        setUserSkin(astronaut);

        const { hasUpgrade, level, maxLevel, maxLevelSkin, skinLevel } =
          astronaut;

        const showLevelUpPage =
          (level === maxLevel && skinLevel === maxLevelSkin) || hasUpgrade;

        let link = `/${PolPickPages.BUILD}/${PolPickPages.BUILD_UPGRADE}`;

        if (showLevelUpPage) {
          link = `/${PolPickPages.BUILD}/${PolPickPages.BUILD_LEVEL_UP}`;
        }

        navigate(link);
      }
    });
  }, []);

  return (
    <div className={style.buildPage}>
      <VewTransition matchesLevel={3} />
    </div>
  );
};

export const BuildPage = () => {
  return (
    <SkinContext>
      <BuildPageContent />
    </SkinContext>
  );
};
