import { energyRefill } from "../../layout/app-layout/AppImages";
import { PopupNotEnoughEnergyAction } from "./ui/action/PopupNotEnoughEnergyAction";

import alien from "../../../assets/img/svg/alien-surprised.svg";

import style from "./PopupNotEnoughEnergy.module.scss";

export const PopupNotEnoughEnergy = () => {
  return (
    <div className={style.popupNotEnoughEnergy}>
      <div className={style.container}>
        <div className={style.imageContainer}>
          <img width={121} height={124} className={style.image} src={alien} />

          <div className={style.bg} />
        </div>

        <h2 className={style.title}>
          <img width={54} height={54} src={energyRefill} />

          <span>Ooops, you’r out of energy!</span>
        </h2>

        <p className={style.description}>
          Your rocket’s grounded! Collect more energy to launch again.
        </p>

        <PopupNotEnoughEnergyAction className={style.action} />
      </div>
    </div>
  );
};
