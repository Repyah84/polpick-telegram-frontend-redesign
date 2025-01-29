import { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { OpenChest } from "../../widgets/open-chest/OpenChest";
import { PolPickPages } from "../../types/pages.enum";
import { ChestRewardInfo } from "../../types/chest/chest-reward-info";

import style from "./ChestOpen.module.scss";
import { ButtonBigComponent } from "../../components/button-big/ButtonBig";

export const ChestOpen = () => {
  const { state } = useLocation();
  const [stateData] = useState(state as ChestRewardInfo);

  const navigation = useNavigate();

  const onCollectClick = () => {
    navigation(PolPickPages.CHESTS);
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
