import { energy as image } from "../../../../../../layout/app-layout/AppImages";

import style from "./Energy.module.scss";

interface Props {
  readonly energy: number;
  readonly maxEnergy: number;
}

export const SlotsEnergy = ({ energy, maxEnergy }: Props) => {
  return (
    <div className={style.slotsEnergy}>
      <span className={style.energy}>
        <span>{energy}</span>/
        <span className={style.maxEnergy}>{maxEnergy}</span>
      </span>

      <img className={style.image} src={image} />
    </div>
  );
};
