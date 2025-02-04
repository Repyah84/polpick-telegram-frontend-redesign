import { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { OpenChest } from "../../widgets/open-chest/OpenChest";
import { PolPickPages } from "../../types/pages.enum";
import { ChestRewardInfo } from "../../types/chest/chest-reward-info";

import style from "./ChestOpen.module.scss";
import { ButtonBigComponent } from "../../components/button-big/ButtonBig";
import { useUser } from "../../hooks/user";

export const ChestOpen = () => {
  const { state } = useLocation();
  const [stateData] = useState(state as ChestRewardInfo);
  const { getRefreshUserData } = useUser();

  const navigation = useNavigate();

  const onCollectClick = () => {
    navigation(PolPickPages.CHESTS);
    getRefreshUserData();
  };

  return (
    <div className={style.chestOpen}>
      <OpenChest stateData={stateData} />

      <div className={style.action}>
        <ButtonBigComponent
          onClick={onCollectClick}
          buttonColor="primary"
          buttonContent="collect"
        />
      </div>
    </div>
  );
};
