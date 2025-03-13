import { useEffect } from "react";
import { VewTransition } from "../../widgets/view-transition/ViewTransition";
import { useUserSkin } from "../../hooks/user-skin";
import { useNavigate } from "react-router-dom";
import { PolPickPages } from "../../types/pages.enum";
import { SkinContextProvider } from "../../providers/skin";
import { EffectsContextProvider } from "../../providers/effects";

import style from "./Build.module.scss";

const BuildPageContent = () => {
  const navigate = useNavigate();

  const { bufferUserSkin } = useUserSkin();

  useEffect(() => {
    if (bufferUserSkin === null) {
      return;
    }

    const { hasUpgrade } = bufferUserSkin;

    let link = `/${PolPickPages.BUILD}/${PolPickPages.BUILD_UPGRADE}`;

    if (hasUpgrade) {
      link = `/${PolPickPages.BUILD}/${PolPickPages.BUILD_LEVEL_UP}`;
    }

    navigate(link);
  }, [bufferUserSkin]);

  return (
    <div className={style.buildPage}>
      <VewTransition matchesLevel={3} />
    </div>
  );
};

export const BuildPage = () => {
  return (
    <SkinContextProvider>
      <EffectsContextProvider>
        <BuildPageContent />
      </EffectsContextProvider>
    </SkinContextProvider>
  );
};
