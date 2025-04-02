import { useEffect } from "react";
import { VewTransition } from "../../widgets/view-transition/ViewTransition";
import { useUserSkin } from "../../hooks/user-skin";
import { useNavigate } from "react-router-dom";
import { PolPickPages } from "../../types/pages.enum";
import { SkinContextProvider } from "../../providers/skin";

import style from "./Build.module.scss";

const BuildPageContent = () => {
  const navigate = useNavigate();

  const { userSkinCash } = useUserSkin();

  useEffect(() => {
    if (userSkinCash === null) {
      return;
    }

    const { hasUpgrade } = userSkinCash;

    let link = `/${PolPickPages.BUILD}/${PolPickPages.BUILD_UPGRADE}`;

    if (hasUpgrade) {
      link = `/${PolPickPages.BUILD}/${PolPickPages.BUILD_LEVEL_UP}`;
    }

    navigate(link);
  }, [userSkinCash]);

  return (
    <div className={style.buildPage}>
      {userSkinCash && <VewTransition matchesLevel={3} />}
    </div>
  );
};

export const BuildPage = () => {
  return (
    <SkinContextProvider>
      <BuildPageContent />
    </SkinContextProvider>
  );
};
