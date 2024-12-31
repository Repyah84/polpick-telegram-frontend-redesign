import { pens } from "../../../../SpinImages";

import style from "./Pans.module.scss";

export const SlotsPans = () => {
  return (
    <div className={style.slotsPans}>
      <img src={pens} className={style.image} />
    </div>
  );
};
