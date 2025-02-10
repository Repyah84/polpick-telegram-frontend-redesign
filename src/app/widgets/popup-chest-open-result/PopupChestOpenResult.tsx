import { useLocation } from "react-router-dom";
import { ButtonBigComponent } from "../../components/button-big/ButtonBig";
import { useState } from "react";
import { ChestRewardInfo } from "../../types/chest/chest-reward-info";
import { OpenChest } from "../open-chest/OpenChest";

import style from "./PopupChestOpenResult.module.scss";

type Props = {
  readonly action: () => Promise<void>;
  readonly close: () => void;
};

export const PopupChestOpenResult = ({ action, close }: Props) => {
  const { state } = useLocation();
  const [stateData] = useState(state as ChestRewardInfo);

  const onCollectClick = () => {
    action();
    close();
  };

  return (
    <div className={style.popupChestOpenResult}>
      <OpenChest stateData={stateData} />

      <div className={style.action}>
        <ButtonBigComponent
          onClick={onCollectClick}
          buttonColor="primary"
          buttonContent={<span>collect</span>}
        />
      </div>
    </div>
  );
};
