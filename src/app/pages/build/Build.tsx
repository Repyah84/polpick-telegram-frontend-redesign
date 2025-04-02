import { useEffect } from "react";
import { VewTransition } from "../../widgets/view-transition/ViewTransition";
import { useUserSkin } from "../../hooks/user-skin";
import { useNavigate } from "react-router-dom";
import { PolPickPages } from "../../types/pages.enum";

import style from "./Build.module.scss";

export const BuildPage = () => {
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
