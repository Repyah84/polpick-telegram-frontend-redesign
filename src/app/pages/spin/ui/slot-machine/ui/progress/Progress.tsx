import { useMemo } from "react";

import gradient from "../../../../../../../assets/img/svg/slots-energy-gradient.svg";

import style from "./Progress.module.scss";

interface Progress {
  readonly maxEnergy: number;
  readonly currentEnergy: number;
}

export const SlotsProgress = ({ currentEnergy, maxEnergy }: Progress) => {
  const getProgress = useMemo(() => {
    const def = maxEnergy - (maxEnergy - currentEnergy);

    return (def / maxEnergy) * 100;
  }, [currentEnergy, maxEnergy]);

  return (
    <div
      style={
        {
          "--slots-progress-value": `${getProgress}%`,
        } as React.CSSProperties
      }
      className={style.slotsProgress}
    >
      <div className={style.leftItem} />
      <div className={style.rightItem} />

      <img className={style.image} src={gradient} />
    </div>
  );
};
