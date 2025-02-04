import { OrionComponent } from "../../../../components/orion/Orion";

import image from "../../../../../assets/img/webp/rewards.webp";

import style from "./PopupDailyRewardsHeader.module.scss";

export const PopupDailyRewardsHeader = () => {
  return (
    <div className={style.popupDailyRewardsHeader}>
      <img className={style.image} width={120} src={image} />

      <OrionComponent
        orionOpacity={0.7}
        className={style.orion}
        orionColor="blue"
        orionType="lg"
      />
    </div>
  );
};
